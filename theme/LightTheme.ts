import type { ThemeTypes } from '@/types/themeTypes/ThemeType';

const PurpleTheme: ThemeTypes = {
    name: 'PurpleTheme',
    dark: false,
    variables: {
        'border-color': '#eeeeee',
        'carousel-control-size': 10
    },
    colors: {
        primary: '#438951', /* Primary color */
        secondary: '#DFEEE2', /* Secondary color */
        info: '#539BFF',
        success: '#438951', /* Success color */
        accent: '#FFAB91',
        warning: '#FFAE1F',
        error: '#FA896B',
        muted: '#5a6a85',
        lightprimary: '#DFEEE2', /* Light primary color */
        lightsecondary: '#D1E7D2', /* Light secondary color */
        lightsuccess: '#438951', /* Light success color */
        lighterror: '#FDEDE8',
        lightwarning: '#FEF5E5',
        textPrimary: '#2C4F33', /* Primary text color */
        textSecondary: '#000000', /* Secondary text color */
        borderColor: '#438951', /* Border color */
        inputBorder: '#000', /* Input border color */
        containerBg: '#ffffff',
        hoverColor: '#f6f9fc',
        surface: '#fff',
        'on-surface-variant': '#fff',
        grey100: '#F6F7F6',
        grey200: '#9FAC9C'
    }
};
export { PurpleTheme };
