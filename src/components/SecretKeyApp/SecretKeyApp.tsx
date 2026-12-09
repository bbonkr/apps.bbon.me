'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FaRegCopy } from 'react-icons/fa';
import { Content } from '../Layouts';
import { appInfo } from './appInfo';
import {
    DEFAULT_LENGTH,
    MAX_COUNT,
    MIN_COUNT,
    SECRET_LENGTHS,
    generateKey,
    validateKey,
    validateLabel,
} from './secretKey';

type CopyResult = 'copied' | 'manual';

const copyText = async (
    text: string,
    input: HTMLInputElement | null,
): Promise<CopyResult> => {
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return 'copied';
        }
    } catch {
        // Fall through to the legacy path.
    }

    if (input) {
        input.focus();
        input.select();
        try {
            if (document.execCommand('copy')) {
                return 'copied';
            }
        } catch {
            // The text stays selected so the user can copy it manually.
        }
    }

    return 'manual';
};

const KeyRow = ({ value }: { value: string }) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [message, setMessage] = useState('');
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(
        () => () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        },
        [],
    );

    const handleCopy = async () => {
        const result = await copyText(value, inputRef.current);
        if (result === 'manual') {
            inputRef.current?.focus();
            inputRef.current?.select();
        }
        setMessage(
            result === 'copied'
                ? 'Copied'
                : 'Copy failed. Press Ctrl+C (Cmd+C) to copy the selected text.',
        );
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => setMessage(''), 2500);
    };

    return (
        <div className="form-group mb-10">
            <div className="input-group">
                <input
                    ref={inputRef}
                    type="text"
                    className="form-control"
                    value={value}
                    readOnly
                    onFocus={(e) => e.currentTarget.select()}
                />
                <div className="input-group-append">
                    <button
                        className="btn"
                        type="button"
                        onClick={handleCopy}
                        disabled={message === 'Copied'}
                    >
                        <FaRegCopy /> {message === 'Copied' ? 'Copied' : 'Copy'}
                    </button>
                </div>
            </div>
            {message && message !== 'Copied' && (
                <div className="text-danger font-size-12">{message}</div>
            )}
        </div>
    );
};

export const SecretKeyApp = () => {
    const { title } = appInfo;

    const [label, setLabel] = useState('');
    const [length, setLength] = useState<number>(DEFAULT_LENGTH);
    const [includeChecksum, setIncludeChecksum] = useState(true);
    const [count, setCount] = useState('1');
    const [generateError, setGenerateError] = useState('');
    const [keys, setKeys] = useState<{ id: number; value: string }[]>([]);
    const nextKeyId = useRef(0);

    const [keyInput, setKeyInput] = useState('');
    const [verifyChecksum, setVerifyChecksum] = useState(true);
    const [result, setResult] = useState<{
        valid: boolean;
        reason: string;
        checksum: boolean;
    } | null>(null);

    const handleGenerate = () => {
        const trimmedLabel = label.trim();
        const labelError = validateLabel(trimmedLabel);
        if (labelError) {
            setGenerateError(labelError);
            return;
        }

        const countValue = Number(count);
        if (
            count.trim() === '' ||
            !Number.isInteger(countValue) ||
            countValue < MIN_COUNT ||
            countValue > MAX_COUNT
        ) {
            setGenerateError(
                `Count must be an integer from ${MIN_COUNT} to ${MAX_COUNT}.`,
            );
            return;
        }

        setGenerateError('');
        // Each key makes its own getRandomValues call so the call stays small.
        setKeys(
            Array.from({ length: countValue }, () => ({
                id: nextKeyId.current++,
                value: generateKey(trimmedLabel, length, includeChecksum),
            })),
        );
    };

    const handleVerify = () => {
        const reason = validateKey(keyInput, verifyChecksum);
        setResult({
            valid: reason === null,
            reason: reason ?? '',
            checksum: verifyChecksum,
        });
    };

    return (
        <Content title={title}>
            <div className="container-fluid">
                <div className="row row-eq-spacing-sm justify-content-center">
                    <div className="col-lg-8">
                        <Content title="1. Generate">
                            <div className="form-group">
                                <label htmlFor="secret-key-label">Label</label>
                                <input
                                    id="secret-key-label"
                                    type="text"
                                    className="form-control"
                                    value={label}
                                    onChange={(e) => setLabel(e.target.value)}
                                    placeholder="myapp"
                                    autoComplete="off"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="secret-key-length">
                                    Secret length
                                </label>
                                <select
                                    id="secret-key-length"
                                    className="form-control"
                                    value={length}
                                    onChange={(e) =>
                                        setLength(Number(e.target.value))
                                    }
                                >
                                    {SECRET_LENGTHS.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <div className="custom-checkbox">
                                    <input
                                        type="checkbox"
                                        id="secret-key-include-checksum"
                                        checked={includeChecksum}
                                        onChange={(e) =>
                                            setIncludeChecksum(e.target.checked)
                                        }
                                    />
                                    <label
                                        htmlFor="secret-key-include-checksum"
                                        className="checkbox-1"
                                    >
                                        Include checksum
                                    </label>
                                </div>
                            </div>
                            <div className="form-group">
                                <label htmlFor="secret-key-count">
                                    Count ({MIN_COUNT} ~ {MAX_COUNT})
                                </label>
                                <input
                                    id="secret-key-count"
                                    type="number"
                                    className="form-control"
                                    value={count}
                                    min={MIN_COUNT}
                                    max={MAX_COUNT}
                                    onChange={(e) => setCount(e.target.value)}
                                />
                            </div>
                            {generateError && (
                                <div className="text-danger mb-10" role="alert">
                                    {generateError}
                                </div>
                            )}
                            <button
                                type="button"
                                className="btn btn-primary mb-10"
                                onClick={handleGenerate}
                            >
                                Generate
                            </button>
                            {keys.map((key) => (
                                <KeyRow key={key.id} value={key.value} />
                            ))}
                        </Content>

                        <Content title="2. Verify">
                            <div className="form-group">
                                <label htmlFor="secret-key-input">Key</label>
                                <input
                                    id="secret-key-input"
                                    type="text"
                                    className="form-control"
                                    value={keyInput}
                                    onChange={(e) => {
                                        setKeyInput(e.target.value);
                                        setResult(null);
                                    }}
                                    autoComplete="off"
                                    spellCheck={false}
                                    autoCapitalize="off"
                                    autoCorrect="off"
                                />
                            </div>
                            <div className="form-group">
                                <div className="custom-checkbox">
                                    <input
                                        type="checkbox"
                                        id="secret-key-verify-checksum"
                                        checked={verifyChecksum}
                                        onChange={(e) => {
                                            setVerifyChecksum(e.target.checked);
                                            setResult(null);
                                        }}
                                    />
                                    <label
                                        htmlFor="secret-key-verify-checksum"
                                        className="checkbox-1"
                                    >
                                        Checksum included
                                    </label>
                                </div>
                                {!verifyChecksum && (
                                    <div className="text-muted font-size-12">
                                        Without the checksum only the format is
                                        verified. This cannot detect tampering.
                                    </div>
                                )}
                            </div>
                            <button
                                type="button"
                                className="btn btn-primary mb-10"
                                onClick={handleVerify}
                            >
                                Verify
                            </button>
                            {result && (
                                <div role="status">
                                    {result.valid ? (
                                        <div>
                                            ✅ Valid
                                            {!result.checksum &&
                                                ' (format only, tampering is not checked)'}
                                        </div>
                                    ) : (
                                        <div className="text-danger">
                                            ❌ Invalid: {result.reason}
                                        </div>
                                    )}
                                </div>
                            )}
                        </Content>
                    </div>
                </div>
            </div>
        </Content>
    );
};

export default SecretKeyApp;
