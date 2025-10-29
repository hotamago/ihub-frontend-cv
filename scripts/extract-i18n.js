#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { glob } from 'glob'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Import language constants
let LANGUAGE_CODES
try {
  const constantsModule = await import('../constants/languages.js')
  LANGUAGE_CODES = constantsModule.LANGUAGE_CODES
} catch {
  console.warn('Could not load language constants, using fallback')
  LANGUAGE_CODES = ['en', 'vi', 'ja']
}

// Configuration
const config = {
  srcDirs: ['pages', 'components', 'layouts'],
  localeDir: 'i18n/locales',
  locales: LANGUAGE_CODES.map(code => `${code}.json`),
  patterns: {
    // Patterns to find hardcoded text
    template: [
      /"([^"]+)"/g, // Double quoted strings
      /'([^']+)'/g, // Single quoted strings
      /`([^`]+)`/g  // Template literals
    ],
    // Patterns to exclude (already using i18n)
    exclude: [
      /\$t\(/g,      // Already using $t()
      /useI18n/g,    // Already using useI18n
      /class=/g,     // CSS classes
      /import/g,     // Import statements
      /export/g,     // Export statements
      /console\./g,  // Console statements
      /\.(vue|js|ts|css|scss)$/g // File extensions
    ]
  }
}

class I18nExtractor {
  constructor() {
    this.extractedTexts = new Set()
    this.currentKeys = new Set()
    this.suggestions = []
  }

  // Load existing translation keys
  async loadExistingKeys() {
    try {
      const englishPath = path.join(__dirname, '..', config.localeDir, 'en.json')
      const content = fs.readFileSync(englishPath, 'utf8')
      const translations = JSON.parse(content)
      this.collectKeys(translations)
    } catch (error) {
      console.warn('Could not load existing translations:', error.message)
    }
  }

  // Recursively collect all keys from translation object
  collectKeys(obj, prefix = '') {
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key
      if (typeof value === 'object' && value !== null) {
        this.collectKeys(value, fullKey)
      } else {
        this.currentKeys.add(fullKey)
      }
    }
  }

  // Check if text should be excluded
  shouldExclude(text) {
    if (!text || text.length < 2 || text.length > 100) return true
    if (/^\d+$/.test(text)) return true // Only numbers
    if (/^[^a-zA-Z]*$/.test(text)) return true // No letters
    if (/^(src|href|class|id|style|width|height|alt)$/i.test(text)) return true // HTML attributes

    for (const pattern of config.patterns.exclude) {
      if (pattern.test(text)) return true
    }

    return false
  }

  // Generate i18n key suggestion
  generateKey(text, context = '') {
    // Clean and normalize text
    let key = text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .trim()
      .replace(/\s+/g, '_')
      .substring(0, 30)

    // Add context prefix if available
    if (context) {
      const contextKey = context
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '_')
        .replace(/_+/g, '_')
        .replace(/^_|_$/g, '')

      if (contextKey) {
        key = `${contextKey}.${key}`
      }
    }

    return key
  }

  // Extract text from a file
  async extractFromFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf8')
      const relativePath = path.relative(process.cwd(), filePath)

      // Get context from file path
      const pathParts = relativePath.split('/')
      const context = pathParts[pathParts.length - 1].replace(/\.(vue|js|ts)$/, '')

      // Find all quoted strings
      const allMatches = []
      for (const pattern of config.patterns.template) {
        const matches = [...content.matchAll(pattern)]
        allMatches.push(...matches)
      }

      for (const match of allMatches) {
        const text = match[1]
        if (this.shouldExclude(text)) continue

        const suggestedKey = this.generateKey(text, context)

        // Check if this text is not already translated
        if (!this.currentKeys.has(suggestedKey) && !this.extractedTexts.has(text)) {
          this.suggestions.push({
            file: relativePath,
            text,
            suggestedKey,
            line: this.getLineNumber(content, match.index)
          })
          this.extractedTexts.add(text)
        }
      }
    } catch (error) {
      console.error(`Error processing ${filePath}:`, error.message)
    }
  }

  // Get line number for a given index in content
  getLineNumber(content, index) {
    return content.substring(0, index).split('\n').length
  }

  // Generate locale file updates
  generateLocaleUpdates() {
    const updates = {}

    // Initialize updates for all supported languages
    for (const code of LANGUAGE_CODES) {
      updates[code] = {}
    }

    for (const suggestion of this.suggestions) {
      const keyParts = suggestion.suggestedKey.split('.')

      // Create nested object structure for each language
      for (const code of LANGUAGE_CODES) {
        let placeholder = suggestion.text
        if (code === 'vi') {
          placeholder = `[VI] ${suggestion.text}`
        } else if (code === 'ja') {
          placeholder = `[JA] ${suggestion.text}`
        }

        this.setNestedValue(updates[code], keyParts, placeholder)
      }
    }

    return updates
  }

  // Set value in nested object
  setNestedValue(obj, keys, value) {
    let current = obj
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) {
        current[keys[i]] = {}
      }
      current = current[keys[i]]
    }
    current[keys[keys.length - 1]] = value
  }

  // Run the extraction process
  async run() {
    console.log('🔍 Starting i18n extraction...\n')
    console.log(`🌍 Supported languages: ${LANGUAGE_CODES.join(', ')}`)

    // Load existing keys
    await this.loadExistingKeys()
    console.log(`📚 Loaded ${this.currentKeys.size} existing translation keys`)

    // Find all source files
    const files = []
    for (const dir of config.srcDirs) {
      const pattern = path.join(dir, '**/*.{vue,js,ts}')
      const dirFiles = await glob(pattern)
      files.push(...dirFiles)
    }

    console.log(`📁 Found ${files.length} source files`)

    // Extract from each file
    for (const file of files) {
      await this.extractFromFile(file)
    }

    console.log(`\n✨ Found ${this.suggestions.length} potential translations`)

    // Display suggestions
    if (this.suggestions.length > 0) {
      console.log('\n📝 Suggestions:')
      console.log('================')

      for (const suggestion of this.suggestions.slice(0, 20)) { // Show first 20
        console.log(`\n📍 ${suggestion.file}:${suggestion.line}`)
        console.log(`   Text: "${suggestion.text}"`)
        console.log(`   Key:  ${suggestion.suggestedKey}`)
        console.log(`   Replace with: {{ $t('${suggestion.suggestedKey}') }}`)
      }

      if (this.suggestions.length > 20) {
        console.log(`\n... and ${this.suggestions.length - 20} more suggestions`)
      }

      // Generate locale file updates
      const updates = this.generateLocaleUpdates()

      console.log('\n🔧 To add these translations, add the following to your locale files:')

      for (const code of LANGUAGE_CODES) {
        console.log(`\n📄 ${code.toUpperCase()} (${code}.json):`)
        console.log(JSON.stringify(updates[code], null, 2))
      }
    } else {
      console.log('\n✅ No hardcoded text found! Your i18n setup looks good.')
    }
  }
}

// Run the extractor
const extractor = new I18nExtractor()
extractor.run().catch(console.error) 