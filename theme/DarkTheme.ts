import type { ThemeTypes } from "@/types/themeTypes/ThemeType";

export const DarkTheme: ThemeTypes = {
  name: "DarkTheme",
  dark: true,
  variables: {
    'border-color': '#eeeeee',
    'carousel-control-size': 10
  },
  colors: {
    primary: '#438951', /* Primary color */
    secondary: '#033019', /* Secondary color */
    info: '#539BFF',
    success: '#B7FBD3', /* Success color */
    accent: '#FFAB91',
    warning: '#FFAE1F',
    error: '#FA896B',
    muted: '#5a6a85',
    lightprimary: '#2C4F33', /* Light primary color */
    lightsecondary: '#105730', /* Light secondary color 438951*/
    lightsuccess: '#B7FBD3', /* Light success color */
    lighterror: '#FDEDE8',
    lightwarning: '#FEF5E5',
    textPrimary: '#ffffff', 
    textSecondary: '#ffffff', 
    borderColor: '#ffffff', 
    inputBorder: '#ffffff',
    containerBg: '#ffffff',
    hoverColor: '#f6f9fc',
    surface: '#033019',
    'on-surface-variant': '#F6F7F6', /* On-surface variant color */
    grey100: '#F6F7F6',
    grey200: '#9FAC9C'
  }
};
