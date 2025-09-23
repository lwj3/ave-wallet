/**
 * 钱包保存功能测试
 * 用于验证钱包数据是否能正确保存和读取
 */

import { WalletService } from '../services/walletService';
import { StorageService } from '../services/storageService';
import { walletStore } from '../store/walletStore';

// 模拟Chrome API（用于测试环境）
interface MockChromeStorage {
  storage: {
    local: {
      set: (data: Record<string, any>) => Promise<void>;
      get: (keys: string[]) => Promise<Record<string, any>>;
      remove: (keys: string[]) => Promise<void>;
    };
  };
}

// 设置测试环境的 Chrome API 模拟
function setupChromeApiMock() {
  const mockStorage: Record<string, any> = {};

  (global as any).chrome = {
    storage: {
      local: {
        set: async (data: Record<string, any>) => {
          Object.assign(mockStorage, data);
          console.log('Mock storage set:', data);
        },
        get: async (keys: string[]) => {
          const result: Record<string, any> = {};
          keys.forEach(key => {
            if (key in mockStorage) {
              result[key] = mockStorage[key];
            }
          });
          console.log('Mock storage get:', result);
          return result;
        },
        remove: async (keys: string[]) => {
          keys.forEach(key => {
            delete mockStorage[key];
          });
          console.log('Mock storage remove:', keys);
        }
      }
    }
  } as MockChromeStorage;
}

// 测试钱包创建和保存功能
async function testWalletSave() {
  console.log('🧪 开始钱包保存测试...');
  
  try {
    // 设置模拟环境
    setupChromeApiMock();
    
    // 测试密码
    const testPassword = 'testPassword123';
    
    console.log('1. 测试钱包创建...');
    const createResult = await walletStore.createWallet(testPassword);
    
    if (!createResult.success) {
      console.error('❌ 钱包创建失败:', createResult.error);
      return false;
    }
    
    console.log('✅ 钱包创建成功!');
    console.log('助记词:', createResult.mnemonic);
    
    console.log('2. 测试数据存储验证...');
    const storedData = await StorageService.getWalletData();
    
    if (!storedData) {
      console.error('❌ 未找到存储的钱包数据');
      return false;
    }
    
    console.log('✅ 找到存储的钱包数据，长度:', storedData.length);
    
    console.log('3. 测试数据解密...');
    const decryptedData = StorageService.decrypt(storedData, testPassword);
    
    if (!decryptedData) {
      console.error('❌ 数据解密失败');
      return false;
    }
    
    console.log('✅ 数据解密成功，长度:', decryptedData.length);
    
    console.log('4. 测试解密数据解析...');
    try {
      const parsedWallet = JSON.parse(decryptedData);
      console.log('✅ 钱包数据解析成功');
      console.log('钱包地址:', parsedWallet.accounts?.[0]?.address);
      console.log('账户数量:', parsedWallet.accounts?.length);
    } catch (parseError) {
      console.error('❌ 钱包数据解析失败:', parseError);
      return false;
    }
    
    console.log('5. 测试钱包解锁...');
    
    // 先锁定钱包
    walletStore.lockWallet();
    
    // 尝试解锁
    const unlockResult = await walletStore.unlockWallet(testPassword);
    
    if (!unlockResult.success) {
      console.error('❌ 钱包解锁失败:', unlockResult.error);
      return false;
    }
    
    console.log('✅ 钱包解锁成功!');
    
    console.log('🎉 所有测试通过！钱包保存功能正常工作。');
    return true;
    
  } catch (error) {
    console.error('❌ 测试过程中发生错误:', error);
    return false;
  }
}

// 错误密码测试
async function testWrongPassword() {
  console.log('🧪 开始错误密码测试...');
  
  try {
    setupChromeApiMock();
    
    // 先创建一个钱包
    const createResult = await walletStore.createWallet('correctPassword');
    if (!createResult.success) {
      console.error('❌ 钱包创建失败');
      return false;
    }
    
    walletStore.lockWallet();
    
    // 尝试用错误密码解锁
    const unlockResult = await walletStore.unlockWallet('wrongPassword');
    
    if (unlockResult.success) {
      console.error('❌ 错误密码解锁成功了，这不应该发生！');
      return false;
    }
    
    console.log('✅ 错误密码正确地被拒绝了');
    return true;
    
  } catch (error) {
    console.error('❌ 错误密码测试失败:', error);
    return false;
  }
}

// 运行所有测试
export async function runWalletTests() {
  console.log('='.repeat(50));
  console.log('🚀 开始运行钱包保存功能测试套件');
  console.log('='.repeat(50));
  
  const test1 = await testWalletSave();
  console.log('\n' + '-'.repeat(30) + '\n');
  const test2 = await testWrongPassword();
  
  console.log('\n' + '='.repeat(50));
  console.log('📊 测试结果总结:');
  console.log(`基本保存功能: ${test1 ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`错误密码处理: ${test2 ? '✅ PASS' : '❌ FAIL'}`);
  console.log('='.repeat(50));
  
  return test1 && test2;
}

// 如果直接运行这个文件，执行测试
if (typeof window !== 'undefined') {
  // 浏览器环境
  (window as any).runWalletTests = runWalletTests;
  console.log('钱包测试工具已加载。请在控制台运行: runWalletTests()');
} else {
  // Node.js 环境
  runWalletTests();
}