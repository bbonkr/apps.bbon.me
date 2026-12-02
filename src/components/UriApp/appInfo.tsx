import React from 'react';
import { FaLink } from 'react-icons/fa';
import { AppModuleInfo } from '../../models/AppModuleInfo';

export const appInfo: AppModuleInfo = {
    title: 'Uri Tools',
    description: 'Uri string encoding, decoding',
    linkTo: '/uritools',
    icon: <FaLink />,
};
