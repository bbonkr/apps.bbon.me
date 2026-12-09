export const ALPHABET =
    '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
export const SECRET_LENGTHS = [32, 40, 48, 64, 128] as const;
export const DEFAULT_LENGTH = 40;
export const MIN_LENGTH = 32;
export const MAX_LENGTH = 128;
export const CHECKSUM_LENGTH = 6;
export const MIN_COUNT = 1;
export const MAX_COUNT = 100;

const LABEL_PATTERN = /^[A-Za-z0-9]{2,10}$/;
const BASE62_PATTERN = /^[0-9A-Za-z]+$/;
// 62 * 4. Bytes at or above this are discarded to avoid modulo bias.
const REJECTION_LIMIT = 248;

const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
        let c = n;
        for (let k = 0; k < 8; k += 1) {
            c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        }
        table[n] = c >>> 0;
    }
    return table;
})();

// The input is always ASCII (label and secret are [A-Za-z0-9_]).
export const crc32 = (text: string): number => {
    let crc = 0xffffffff;
    for (let i = 0; i < text.length; i += 1) {
        crc = CRC_TABLE[(crc ^ text.charCodeAt(i)) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
};

export const toBase62 = (value: number, length: number): string => {
    let result = '';
    let rest = value;
    do {
        result = ALPHABET[rest % 62] + result;
        rest = Math.floor(rest / 62);
    } while (rest > 0);
    return result.padStart(length, '0');
};

export const checksum = (label: string, random: string): string =>
    toBase62(crc32(`${label}_${random}`), CHECKSUM_LENGTH);

export const randomPart = (length: number): string => {
    let result = '';
    // Request a bit more than needed since some bytes are rejected.
    // Stays far below the 65536 byte limit of getRandomValues.
    const buffer = new Uint8Array(length * 2);
    while (result.length < length) {
        crypto.getRandomValues(buffer);
        for (let i = 0; i < buffer.length && result.length < length; i += 1) {
            if (buffer[i] < REJECTION_LIMIT) {
                result += ALPHABET[buffer[i] % 62];
            }
        }
    }
    return result;
};

export const validateLabel = (label: string): string | null =>
    LABEL_PATTERN.test(label)
        ? null
        : 'Label must be 2 to 10 letters or digits (A-Z, a-z, 0-9).';

export const generateKey = (
    label: string,
    length: number,
    includeChecksum: boolean,
): string => {
    const random = randomPart(length);
    return `${label}_${random}${includeChecksum ? checksum(label, random) : ''}`;
};

// Returns null when valid, otherwise the first failed rule.
// The reason describes the rule only and never contains the input.
export const validateKey = (
    input: string,
    includeChecksum: boolean,
): string | null => {
    const key = input.trim();
    const parts = key.split('_');
    if (parts.length !== 2) {
        return 'Rule 1: splitting by "_" must give exactly 2 parts.';
    }
    const [label, secret] = parts;
    if (!LABEL_PATTERN.test(label)) {
        return 'Rule 2: label must be 2 to 10 letters or digits.';
    }
    if (!BASE62_PATTERN.test(secret)) {
        return 'Rule 3: secret must contain base62 characters only.';
    }
    if (!includeChecksum) {
        if (secret.length < MIN_LENGTH || secret.length > MAX_LENGTH) {
            return `Rule 4: random part length must be ${MIN_LENGTH} to ${MAX_LENGTH}.`;
        }
        return null;
    }
    if (secret.length < CHECKSUM_LENGTH) {
        return `Rule 4: secret is shorter than the checksum length (${CHECKSUM_LENGTH}).`;
    }
    const min = MIN_LENGTH + CHECKSUM_LENGTH;
    const max = MAX_LENGTH + CHECKSUM_LENGTH;
    if (secret.length < min || secret.length > max) {
        return `Rule 4: secret length must be ${min} to ${max} (random part ${MIN_LENGTH} to ${MAX_LENGTH} plus checksum ${CHECKSUM_LENGTH}).`;
    }
    const random = secret.slice(0, secret.length - CHECKSUM_LENGTH);
    if (secret.slice(random.length) !== checksum(label, random)) {
        return 'Rule 6: checksum does not match.';
    }
    return null;
};
