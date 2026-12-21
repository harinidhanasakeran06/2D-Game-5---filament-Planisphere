export class EventBus {
    constructor() {
        this.events = {};
    }

    on(name, callback) {
        (this.events[name] ||= []).push(callback);
    }

    emit(name, data) {
        (this.events[name] || []).forEach(callback => {
            callback(data);
        });
    }

    off(name, callback) {
        this.events[name] = (this.events[name] || [])
            .filter(item => item !== callback);
    }
}