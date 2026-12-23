import axios from "axios";
import { ReactPromise, RejectedReactPromise } from "react";

const cache = new Map<string, ReactPromise<unknown>>();

export function fetchData<T>(url: string): ReactPromise<T> {
    if (cache.has(url)) {
        const prom = cache.get(url) as ReactPromise<T>;
        if (prom.status === 'pending' || prom.status === 'fulfilled') return prom;
    }
    const prom = axios.get(url).then(val => {
        prom.status = 'fulfilled';
        return val.data;
    }, reason => {
        prom.status = 'rejected';
        (prom as RejectedReactPromise<T>).reason = reason; 
        return Promise.reject(reason);
    }) as ReactPromise<T>;
    prom.status = 'pending';
    cache.set(url, prom);
    return prom;
}
