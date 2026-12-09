import React from 'react';
import { FaLock } from 'react-icons/fa';
import { AppModuleInfo } from '../../models/AppModuleInfo';

export const appInfo: AppModuleInfo = {
    title: 'Secret Key',
    description: 'Generate and verify secret keys',
    linkTo: '/secret-key',
    icon: <FaLock />,
};
