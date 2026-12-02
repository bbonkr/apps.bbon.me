import React from 'react';
import { Config } from './models';
import { siteInfo } from './siteInfo';
import { FaBlog, FaGithub, FaFacebook, FaTwitter } from 'react-icons/fa';

export const config: Config = {
    title: siteInfo.title,
    gitHubRepositoryUrl: 'https://github.com/bbonkr/apps.bbon.me',
    gitHubIssueUrl: '/issues',
    version: siteInfo.version,
    description: siteInfo.description,
    googleAnalyticsTraceId: siteInfo.googleAnalyticsTraceId,
    author: {
        name: 'bbon',
        email: 'dev@bbon.kr',
        url: 'https://bbon.kr',
    },
    contacts: [
        {
            title: 'Blog',
            href: 'https://bbon.kr',
            target: 'external',
            icon: <FaBlog />,
        },
        {
            title: 'GitHub',
            href: 'https://github.com/bbonkr',
            target: 'external',
            icon: <FaGithub />,
        },
        {
            title: 'Facebook',
            href: 'https://facebook.com/bbonkr',
            target: 'external',
            icon: <FaFacebook />,
        },
        {
            title: 'Twitter',
            href: 'https://twitter.com/bbonkr',
            target: 'external',
            icon: <FaTwitter />,
        },
    ],
};
