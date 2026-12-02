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
            // New React Compiler rule; the existing effects are out of scope for
            // this migration.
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
