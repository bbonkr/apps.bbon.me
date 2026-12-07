import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-plugin-prettier/recommended';

export default defineConfig([
    ...nextVitals,
    ...nextTs,
    prettier,
    {
        rules: {
            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    args: 'after-used',
                    argsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_',
                },
            ],
            '@typescript-eslint/no-empty-object-type': 'off',
            // The site is a static export without an image optimizer, so
            // next/image would only add `images.unoptimized`.
            '@next/next/no-img-element': 'off',
        },
    },
    {
        // React Compiler rule. These form components validate in an effect
        // and are not migrated yet. Do not add files here without a reason.
        files: [
            'src/components/JsonFormatterApp/JsonFormatterApp.tsx',
            'src/components/QrCodeGenerator/QrCodeGenerator.tsx',
            'src/components/UriApp/UriApp.tsx',
        ],
        rules: {
            'react-hooks/set-state-in-effect': 'off',
        },
    },
    globalIgnores([
        '.next/**',
        'out/**',
        'next-env.d.ts',
        '.work/**',
        '.work-archive/**',
    ]),
]);
