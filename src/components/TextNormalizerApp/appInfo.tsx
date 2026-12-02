import React from 'react';
import { FaPaperPlane } from 'react-icons/fa';
import { AppModuleInfo } from '../../models/AppModuleInfo';

export const appInfo: AppModuleInfo = {
    title: 'Text Normalizer',
    description:
        'You can find some invisible characters in your string, and copy safe string that removed invisible characters.',
    linkTo: '/text-normalizer',
    icon: <FaPaperPlane />,
};
