export const chatsAPI = {
    getChats: async (params = {}) => {
        // 't----ds/medu-chat-bot/get-sessions-by-id'
        const key = 'ds/medu-chat-bot/get-sessions-by-id';
        return []
        // return await $self.ds({ key, params });
    },
    getChat: async (params = {}) => {
        const key = 'ds/medu-chat-bot/get-history-by-session-id';
        // return await $self.ds({ key, params });
        return []

    },
    initChat: async (params = {}) => {
        // 't---ds/medu-chat-bot/init-chat';
        const key = 'ds/student-assistant/chat/init-chat';
        // return await $self.ds({ key, params });
        return []

    },
    sendMessage: async (params = {}) => {
        // 't---ds/medu-chat-bot/send-msg';
        const key = 'ds/student-assistant/chat/send-msg';
        // return await $self.ds({ key, params });
        return []

    },
    addHistory: async (data = {}) => {
        const formId = 'fr/medu-chat-bot/add-history';
        // return await $self.fr({ formId, data });
        return []

    },
    removeChat: async (data = {}) => {
        const formId = 'fr/medu-chat-bot/disable-session';
        // return await $self.fr({ formId, data });
        return []

    }

};
