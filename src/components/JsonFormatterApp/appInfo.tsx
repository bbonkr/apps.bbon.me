import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import { AppModuleInfo } from '../../models/AppModuleInfo';

export const appInfo: AppModuleInfo = {
    title: 'Json Formatter',
    description: 'Easy to read json formatter.',
    linkTo: '/json-formatter',
    icon: <FaQuoteLeft />,
};
