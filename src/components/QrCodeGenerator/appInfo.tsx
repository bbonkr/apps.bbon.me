import React from 'react';
import { FaQrcode } from 'react-icons/fa';
import { AppModuleInfo } from '../../models/AppModuleInfo';

export const appInfo: AppModuleInfo = {
    title: 'Qr Code',
    description: 'Qr code generator',
    linkTo: '/qrcode',
    icon: <FaQrcode />,
};
