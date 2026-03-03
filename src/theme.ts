import { defaultTheme } from 'react-admin';
import { createTheme } from '@mui/material/styles';

// ─── AUREA Neobrutalist Design Tokens (matching frontend) ───
const brand = '#FB8500';
const brandAlt = '#FF6B35';
const black = '#1a1a1a';
const warmWhite = '#FFFEF9';
const accentBg = '#FFE8DC';
const bodyBg = '#fafafa';
const border = '3px solid #000000';
const borderLight = '2px solid #000000';
const shadow = '2px 2px 0px #1a1a1a';

// ─── Light Theme ───
export const supabaseTheme = createTheme({
    ...defaultTheme,
    palette: {
        mode: 'light',
        primary: { main: brand },
        secondary: { main: black },
        background: { default: bodyBg, paper: '#ffffff' },
        text: { primary: black, secondary: '#4a4a4a' },
        divider: '#e8e8e8',
    },
    typography: {
        fontFamily: ['Poppins', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'].join(','),
        h1: { fontWeight: 900 },
        h2: { fontWeight: 800 },
        h3: { fontWeight: 700 },
        h4: { fontWeight: 700 },
        h5: { fontWeight: 700 },
        h6: { fontWeight: 700 },
        body1: { color: black, fontWeight: 500 },
        body2: { color: '#4a4a4a', fontWeight: 500 },
        button: { textTransform: 'none', fontWeight: 700 },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        ...defaultTheme.components,
        // Only style contained/outlined buttons — leave text/icon buttons clean
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 700,
                    borderRadius: '10px',
                    transition: 'all 0.15s ease',
                },
                contained: {
                    backgroundColor: brand,
                    color: '#ffffff',
                    border: borderLight,
                    boxShadow: shadow,
                    '&:hover': {
                        backgroundColor: brandAlt,
                        transform: 'translate(-1px, -1px)',
                        boxShadow: '3px 3px 0px #1a1a1a',
                    },
                    '&:active': {
                        transform: 'translate(1px, 1px)',
                        boxShadow: '0px 0px 0px #1a1a1a',
                    },
                },
                outlined: {
                    backgroundColor: '#ffffff',
                    border: borderLight,
                    boxShadow: shadow,
                    color: black,
                    '&:hover': {
                        backgroundColor: accentBg,
                        border: borderLight,
                        transform: 'translate(-1px, -1px)',
                        boxShadow: '3px 3px 0px #1a1a1a',
                    },
                },
                text: {
                    border: 'none',
                    boxShadow: 'none',
                    '&:hover': {
                        backgroundColor: accentBg,
                        transform: 'none',
                        boxShadow: 'none',
                    },
                },
                sizeSmall: {
                    borderRadius: '8px',
                    fontSize: '0.8rem',
                },
            },
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    border: 'none',
                    boxShadow: 'none',
                    '&:hover': {
                        backgroundColor: accentBg,
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: shadow,
                    border: border,
                    borderRadius: '16px',
                    backgroundColor: '#ffffff',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
                elevation1: { boxShadow: shadow },
                // Dropdown/Popover menus
                elevation8: {
                    border: borderLight,
                    boxShadow: shadow,
                    borderRadius: '10px',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: '8px',
                    fontWeight: 600,
                    border: '1.5px solid #e0e0e0',
                    boxShadow: 'none',
                },
                colorPrimary: {
                    border: `1.5px solid ${brand}`,
                    backgroundColor: accentBg,
                    color: black,
                },
            },
        },
        RaSidebar: {
            styleOverrides: {
                root: {
                    '& .MuiDrawer-paper': {
                        borderRight: border,
                        backgroundColor: warmWhite,
                    },
                },
            },
        },
        RaMenuItemLink: {
            styleOverrides: {
                root: {
                    borderRadius: '10px',
                    margin: '4px 8px',
                    padding: '10px 16px',
                    color: '#4a4a4a',
                    fontWeight: 600,
                    border: '2px solid transparent',
                    transition: 'all 0.15s ease',
                    '&.RaMenuItemLink-active': {
                        backgroundColor: accentBg,
                        color: black,
                        fontWeight: 700,
                        border: borderLight,
                        boxShadow: shadow,
                        '& .MuiListItemIcon-root': { color: brandAlt },
                    },
                    '&:hover': {
                        backgroundColor: accentBg,
                        color: black,
                        border: borderLight,
                        boxShadow: shadow,
                        transform: 'translate(-0.5px, -0.5px)',
                        '& .MuiListItemIcon-root': { color: brandAlt },
                    },
                },
            },
        },
        RaLayout: {
            styleOverrides: {
                root: { '& .RaLayout-content': { backgroundColor: bodyBg, padding: '16px 24px' } },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: brand,
                    color: '#ffffff',
                    boxShadow: '0 3px 0px #000000',
                    borderBottom: border,
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: '10px',
                    backgroundColor: '#ffffff',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#d0d0d0', borderWidth: '2px' },
                    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#000000' },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: brand, borderWidth: '2px' },
                },
            },
        },
        // Remove MuiTableContainer border — RaList already provides it
        MuiTableContainer: {
            styleOverrides: {
                root: {
                    borderRadius: 0,
                    border: 'none',
                    boxShadow: 'none',
                    overflow: 'visible',
                },
            },
        },
        RaList: {
            styleOverrides: {
                root: {
                    '& .RaList-main': {
                        boxShadow: shadow,
                        border: border,
                        borderRadius: '16px',
                        overflow: 'hidden',
                        marginTop: '16px',
                        backgroundColor: '#ffffff',
                    },
                },
            },
        },
        RaDatagrid: {
            styleOverrides: {
                root: {
                    '& .RaDatagrid-headerCell': {
                        backgroundColor: accentBg,
                        color: black,
                        fontWeight: 700,
                        borderBottom: border,
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        padding: '14px 16px',
                        whiteSpace: 'nowrap',
                    },
                    '& .MuiTableCell-root': {
                        borderBottom: '1.5px solid #e8e8e8',
                        fontWeight: 500,
                        padding: '12px 16px',
                        fontSize: '0.875rem',
                        lineHeight: 1.6,
                    },
                    '& .MuiTableRow-root:hover': {
                        backgroundColor: '#FFF5ED',
                    },
                    '& .MuiTableRow-root:last-child .MuiTableCell-root': {
                        borderBottom: 'none',
                    },
                },
            },
        },
        RaShow: {
            styleOverrides: {
                root: {
                    '& .RaShow-card': {
                        border: border,
                        borderRadius: '16px',
                        boxShadow: shadow,
                    },
                },
            },
        },
        MuiToolbar: {
            styleOverrides: {
                root: {
                    '& .MuiButton-text': {
                        fontWeight: 600,
                    },
                },
            },
        },
        MuiTablePagination: {
            styleOverrides: {
                root: {
                    borderTop: '2px solid #e8e8e8',
                    '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                        fontWeight: 600,
                        fontSize: '0.8rem',
                    },
                },
            },
        },
    },
});

// ─── Dark Theme ───
const darkBg = '#1a1a1a';
const darkPaper = '#2a2a2a';
const darkBorder = '3px solid #444444';
const darkBorderLight = '2px solid #444444';
const darkShadow = '2px 2px 0px rgba(255,255,255,0.15)';

export const supabaseDarkTheme = createTheme({
    ...defaultTheme,
    palette: {
        mode: 'dark',
        primary: { main: brand },
        secondary: { main: '#ffffff' },
        background: { default: darkBg, paper: darkPaper },
        text: { primary: '#f5f5f5', secondary: '#b0b0b0' },
        divider: '#3a3a3a',
    },
    typography: {
        fontFamily: ['Poppins', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'].join(','),
        h1: { fontWeight: 900 },
        h2: { fontWeight: 800 },
        h3: { fontWeight: 700 },
        h4: { fontWeight: 700 },
        h5: { fontWeight: 700 },
        h6: { fontWeight: 700 },
        body1: { color: '#f5f5f5', fontWeight: 500 },
        body2: { color: '#b0b0b0', fontWeight: 500 },
        button: { textTransform: 'none', fontWeight: 700 },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        ...defaultTheme.components,
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontWeight: 700,
                    borderRadius: '10px',
                    transition: 'all 0.15s ease',
                },
                contained: {
                    backgroundColor: brand,
                    color: '#ffffff',
                    border: darkBorderLight,
                    boxShadow: darkShadow,
                    '&:hover': {
                        backgroundColor: brandAlt,
                        transform: 'translate(-1px, -1px)',
                        boxShadow: '3px 3px 0px rgba(255,255,255,0.2)',
                    },
                },
                outlined: {
                    border: darkBorderLight,
                    boxShadow: darkShadow,
                    '&:hover': {
                        border: darkBorderLight,
                    },
                },
                text: {
                    border: 'none',
                    boxShadow: 'none',
                },
            },
        },
        MuiIconButton: {
            styleOverrides: {
                root: {
                    border: 'none',
                    boxShadow: 'none',
                    '&:hover': {
                        backgroundColor: '#3a3a3a',
                    },
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    boxShadow: darkShadow,
                    border: darkBorder,
                    borderRadius: '16px',
                    backgroundColor: darkPaper,
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: { backgroundImage: 'none', backgroundColor: darkPaper },
                elevation1: { boxShadow: darkShadow },
                elevation8: {
                    border: darkBorderLight,
                    boxShadow: darkShadow,
                    borderRadius: '10px',
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: '8px',
                    fontWeight: 600,
                    border: '1.5px solid #444444',
                    boxShadow: 'none',
                },
            },
        },
        RaSidebar: {
            styleOverrides: {
                root: {
                    '& .MuiDrawer-paper': {
                        borderRight: darkBorder,
                        backgroundColor: '#222222',
                    },
                },
            },
        },
        RaMenuItemLink: {
            styleOverrides: {
                root: {
                    borderRadius: '10px',
                    margin: '4px 8px',
                    padding: '10px 16px',
                    color: '#b0b0b0',
                    fontWeight: 600,
                    border: '2px solid transparent',
                    transition: 'all 0.15s ease',
                    '&.RaMenuItemLink-active': {
                        backgroundColor: '#3a3a3a',
                        color: '#f5f5f5',
                        fontWeight: 700,
                        border: darkBorderLight,
                        boxShadow: darkShadow,
                        '& .MuiListItemIcon-root': { color: brand },
                    },
                    '&:hover': {
                        backgroundColor: '#3a3a3a',
                        color: '#f5f5f5',
                        border: darkBorderLight,
                        boxShadow: darkShadow,
                        '& .MuiListItemIcon-root': { color: brand },
                    },
                },
            },
        },
        RaLayout: {
            styleOverrides: {
                root: { '& .RaLayout-content': { backgroundColor: darkBg, padding: '16px 24px' } },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#2a2a2a',
                    color: '#f5f5f5',
                    boxShadow: '0 3px 0px rgba(255,255,255,0.1)',
                    borderBottom: darkBorder,
                },
            },
        },
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: '10px',
                    backgroundColor: '#333333',
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: '#444444', borderWidth: '2px' },
                    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#666666' },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: brand, borderWidth: '2px' },
                },
            },
        },
        MuiTableContainer: {
            styleOverrides: {
                root: {
                    borderRadius: 0,
                    border: 'none',
                    boxShadow: 'none',
                    overflow: 'visible',
                },
            },
        },
        RaList: {
            styleOverrides: {
                root: {
                    '& .RaList-main': {
                        boxShadow: darkShadow,
                        border: darkBorder,
                        borderRadius: '16px',
                        overflow: 'hidden',
                        marginTop: '16px',
                        backgroundColor: darkPaper,
                    },
                },
            },
        },
        RaDatagrid: {
            styleOverrides: {
                root: {
                    '& .RaDatagrid-headerCell': {
                        backgroundColor: '#333333',
                        color: '#f5f5f5',
                        fontWeight: 700,
                        borderBottom: darkBorder,
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        padding: '14px 16px',
                        whiteSpace: 'nowrap',
                    },
                    '& .MuiTableCell-root': {
                        borderBottom: '1.5px solid #3a3a3a',
                        fontWeight: 500,
                        padding: '12px 16px',
                        fontSize: '0.875rem',
                        lineHeight: 1.6,
                    },
                    '& .MuiTableRow-root:hover': {
                        backgroundColor: '#333333',
                    },
                    '& .MuiTableRow-root:last-child .MuiTableCell-root': {
                        borderBottom: 'none',
                    },
                },
            },
        },
    },
});

