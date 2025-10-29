<template>
    <footer class="footer-section border-t"
        style="background-color: var(--color-bg-primary); border-top-color: var(--color-border-primary);">
        <div class="container mx-auto px-6 py-16">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                <div class="lg:col-span-2">
                    <NuxtLink to="/" class="flex items-center gap-2">
                        <NuxtImg src="/images/logos/logo.png" alt="logo" class="w-10 h-10" />
                    </NuxtLink>
                    <p class="footer-copyright mt-4 text-sm" style="color: var(--color-text-tertiary);">{{
                        $t('footer.copyright') }}</p>
                </div>
                <div>
                    <h4 class="footer-heading font-bold" style="color: var(--color-text-primary);">{{
                        $t('footer.keyProjects.title') }}</h4>
                    <ul class="footer-links mt-4 space-y-2">
                        <li>
                            <NuxtLink to="/challenge" class="footer-link transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-cyan-custom)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'">{{
                                    $t('footer.keyProjects.hubChallenge') }}</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/academy" class="footer-link transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-cyan-custom)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'">{{
                                    $t('footer.keyProjects.academy') }}</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/accelerator" class="footer-link transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-cyan-custom)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'">{{
                                    $t('footer.keyProjects.accelerator') }}</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/launchpad" class="footer-link transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-cyan-custom)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'">{{
                                    $t('footer.keyProjects.launchpad') }}</NuxtLink>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 class="footer-heading font-bold" style="color: var(--color-text-primary);">{{
                        $t('footer.hubEcosystem.title') }}</h4>
                    <ul class="footer-links mt-4 space-y-2">
                        <li>
                            <NuxtLink to="/about" class="footer-link transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-cyan-custom)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'">{{
                                    $t('footer.hubEcosystem.aboutHub') }}</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/community" class="footer-link transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-cyan-custom)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'">{{
                                    $t('footer.hubEcosystem.community') }}</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/investors" class="footer-link transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-cyan-custom)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'">{{
                                    $t('footer.hubEcosystem.forInvestors') }}</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/careers" class="footer-link transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-cyan-custom)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'">{{
                                    $t('footer.hubEcosystem.careers') }}</NuxtLink>
                        </li>
                        <li>
                            <NuxtLink to="/faq" class="footer-link transition-colors"
                                style="color: var(--color-text-secondary);"
                                onmouseover="this.style.color='var(--color-cyan-custom)'"
                                onmouseout="this.style.color='var(--color-text-secondary)'">{{
                                    $t('footer.hubEcosystem.faqs') }}</NuxtLink>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 class="footer-heading font-bold" style="color: var(--color-text-primary);">{{
                        $t('footer.contact.title') }}</h4>
                    <ul class="footer-contact mt-4 space-y-2" style="color: var(--color-text-secondary);">
                        <li class="flex gap-2">
                            <Icon name="heroicons:map-pin" class="h-5 w-5 flex-shrink-0" />
                            {{ $t('footer.contact.address') }}
                        </li>
                        <li class="flex gap-2">
                            <Icon name="heroicons:phone" class="h-5 w-5 flex-shrink-0" />
                            {{ $t('footer.contact.phone') }}
                        </li>
                        <li class="flex gap-2">
                            <Icon name="heroicons:envelope" class="h-5 w-5 flex-shrink-0" />
                            {{ $t('footer.contact.email') }}
                        </li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center text-sm"
                style="border-top-color: var(--color-border-primary); color: var(--color-text-tertiary);">
                <div class="flex gap-6">
                    <NuxtLink to="/privacy" class="transition-colors" style="color: var(--color-text-tertiary);"
                        onmouseover="this.style.color='var(--color-text-primary)'"
                        onmouseout="this.style.color='var(--color-text-tertiary)'">{{ $t('footer.legal.privacy') }}
                    </NuxtLink>
                    <NuxtLink to="/terms" class="transition-colors" style="color: var(--color-text-tertiary);"
                        onmouseover="this.style.color='var(--color-text-primary)'"
                        onmouseout="this.style.color='var(--color-text-tertiary)'">{{ $t('footer.legal.terms') }}
                    </NuxtLink>
                </div>
            </div>
        </div>
    </footer>
</template>

<style scoped>
.footer-section {
    background-color: var(--color-bg-primary);
    border-top: 1px solid var(--color-border-primary);
}

.footer-heading {
    color: var(--color-text-primary);
    font-weight: var(--font-weight-bold);
    margin-bottom: var(--spacing-lg);
}

.footer-link {
    color: var(--color-text-secondary);
    transition: color var(--transition-fast);
    text-decoration: none;
}

.footer-link:hover {
    color: var(--color-cyan-custom);
}

.footer-contact {
    color: var(--color-text-secondary);
}

.footer-contact li {
    display: flex;
    gap: var(--spacing-sm);
    align-items: flex-start;
    font-size: var(--font-size-sm);
    line-height: var(--line-height-relaxed);
}

.footer-contact svg {
    color: var(--color-text-tertiary);
    width: 1.25rem;
    height: 1.25rem;
    flex-shrink: 0;
    margin-top: 0.125rem;
}

.footer-copyright {
    color: var(--color-text-tertiary);
    font-size: var(--font-size-sm);
}

.footer-bottom {
    border-top: 1px solid var(--color-border-primary);
    padding-top: var(--spacing-2xl);
    margin-top: var(--spacing-3xl);
}

.footer-bottom a {
    color: var(--color-text-tertiary);
    transition: color var(--transition-fast);
}

.footer-bottom a:hover {
    color: var(--color-text-primary);
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .footer-section .grid {
        grid-template-columns: repeat(2, 1fr);
        gap: var(--spacing-xl);
    }

    .footer-section .lg\:col-span-2 {
        grid-column: span 2;
    }

    .footer-bottom {
        text-align: center;
    }

    .footer-bottom .flex {
        flex-direction: column;
        gap: var(--spacing-lg);
    }
}

@media (max-width: 480px) {
    .footer-section .grid {
        grid-template-columns: 1fr;
    }

    .footer-section .lg\:col-span-2 {
        grid-column: span 1;
    }
}
</style>