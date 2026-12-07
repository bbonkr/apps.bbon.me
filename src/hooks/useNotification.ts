interface NotificationInformation {
    title: string;
    body: string;
    icon?: string;
}

const isSupported = () => typeof Notification !== 'undefined';

export const useNotification = () => {
    const requestPermission = async (): Promise<NotificationPermission> => {
        if (!isSupported()) {
            return 'denied';
        }

        return await Notification.requestPermission();
    };

    const notifyInternal = (options: NotificationInformation) => {
        const { title, body, icon } = options;

        try {
            new Notification(title, {
                body: body,
                icon: icon ?? '/bbon-icon.png',
            });
        } catch {
            // Some mobile browsers expose Notification but throw on
            // construction (e.g. Android Chrome requires a service worker).
        }
    };

    const notify = (options: NotificationInformation) => {
        if (!isSupported()) {
            return;
        }

        if (Notification.permission === 'granted') {
            notifyInternal(options);
        } else if (Notification.permission === 'default') {
            requestPermission().then((result) => {
                if (result === 'granted') {
                    notifyInternal(options);
                }
            });
        }
    };

    return {
        requestPermission,
        notify,
    };
};

type UseNotificationHook = typeof useNotification;
export type UseNotification = ReturnType<UseNotificationHook>;
