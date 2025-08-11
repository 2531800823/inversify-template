import { containerServices } from './services';
import { Container } from 'inversify';

/**
 * 初始化所有服务，使用字符串键作为标识符绑定服务
 * @param container inversify 的容器实例
 */
export function initServices(container: Container) {
    // 使用 Object.entries 获取键值对，键作为绑定标识符
    Object.entries(containerServices).forEach(([key, ServiceClass]) => {
        container.bind(key).to(ServiceClass);
    });
}
