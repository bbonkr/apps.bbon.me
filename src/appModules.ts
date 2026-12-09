import { AppModuleInfo } from './models/AppModuleInfo';
import { appInfo as textNormalizerInfo } from './components/TextNormalizerApp/appInfo';
import { appInfo as guidGeneratorInfo } from './components/GuidGenertatorApp/appInfo';
import { appInfo as jsonFormatterInfo } from './components/JsonFormatterApp/appInfo';
import { appInfo as qrCodeGeneratorInfo } from './components/QrCodeGenerator/appInfo';
import { appInfo as uriToolsInfo } from './components/UriApp/appInfo';
import { appInfo as secretKeyInfo } from './components/SecretKeyApp/appInfo';

export const appModules: AppModuleInfo[] = [
    textNormalizerInfo,
    guidGeneratorInfo,
    jsonFormatterInfo,
    qrCodeGeneratorInfo,
    uriToolsInfo,
    secretKeyInfo,
];
