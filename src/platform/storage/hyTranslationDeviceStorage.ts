/**
 * @file src/platform/storage/hyTranslationDeviceStorage.ts
 * 文件职责：持久保存腾讯混元 Hy 网页翻译的匿名设备标识，使后台重启后复用同一匿名身份而不是反复重新登录。
 * 主要内容：导出设备标识专用存储键与 load/save 端口，读取时把 WXT 返回的空值归一为 undefined。
 * 模块边界：只存一个可再生的随机设备标识字符串，不存 token、userId、原文、译文、Cookie、用户密钥或个人配置。
 */
import {storage} from '@wxt-dev/storage';

export const HY_TRANSLATION_DEVICE_ID_STORAGE_KEY = 'local:hyTranslationDeviceId:v1';

/** 匿名设备标识的读取与保存端口；存储不可用时由会话层退化为临时身份，不阻断翻译。 */
export interface HyTranslationDeviceIdStore {
    load(): Promise<string | undefined>;
    save(deviceId: string): Promise<void>;
}

export const hyTranslationDeviceIdStorage: HyTranslationDeviceIdStore = {
    // WXT 存储对缺失键可能返回 null；端口统一归一为 undefined，会话层只处理一种缺省。
    load: async () => (await storage.getItem(HY_TRANSLATION_DEVICE_ID_STORAGE_KEY)) ?? undefined,
    save: deviceId => storage.setItem(HY_TRANSLATION_DEVICE_ID_STORAGE_KEY, deviceId),
};