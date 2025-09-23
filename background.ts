// 添加类型声明
declare const chrome: any;

// 监听来自content script的消息
chrome.runtime.onMessage.addListener((request: any, sender: any, sendResponse: any) => {
  console.log("Background received message:", request)
  
  switch (request.type) {
    case "GET_WALLET_STATE":
      // 返回钱包状态
      sendResponse({ isUnlocked: false })
      break
    
    case "SIGN_TRANSACTION":
      // 处理交易签名请求
      console.log("Sign transaction request:", request.data)
      sendResponse({ success: true })
      break
    
    case "PROVIDER_REQUEST":
      // 处理来自页面的Provider请求
      handleProviderRequest(request.data, sender, sendResponse)
      return true // 保持消息通道开放
    
    default:
      sendResponse({ error: "Unknown message type" })
  }
  
  return true // 保持消息通道开放
})

// 处理Provider请求
async function handleProviderRequest(data: any, sender: any, sendResponse: (response: any) => void) {
  try {
    console.log("Provider request:", data)
    
    // 根据方法类型处理不同的请求
    switch (data.method) {
      case "eth_requestAccounts":
        // 请求账户访问权限
        sendResponse({ 
          result: ["0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"] // 示例地址
        })
        break
        
      case "eth_accounts":
        // 获取当前账户
        sendResponse({ 
          result: ["0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"] // 示例地址
        })
        break
        
      case "eth_chainId":
        // 获取链ID
        sendResponse({ 
          result: "0x1" // Ethereum主网
        })
        break
        
      case "personal_sign":
        // 签名消息
        sendResponse({ 
          result: "0x1234567890abcdef" // 示例签名
        })
        break
        
      default:
        sendResponse({ 
          result: null,
          error: `Method ${data.method} not implemented`
        })
    }
  } catch (error) {
    console.error("Error handling provider request:", error)
    sendResponse({ 
      error: "Internal error" 
    })
  }
}

// 插件安装时的初始化
chrome.runtime.onInstalled.addListener(() => {
  console.log("Crypto Wallet extension installed")
  
  // 初始化存储
  chrome.storage.local.set({
    networks: [
      {
        name: 'Ethereum Mainnet',
        chainId: 1,
        rpcUrl: 'https://mainnet.infura.io/v3/e66e40052f794e9da0da2dc20d49dbbd',
        blockExplorerUrl: 'https://etherscan.io',
        nativeCurrency: {
          name: 'Ethereum',
          symbol: 'ETH',
          decimals: 18
        }
      }
    ]
  })
})

export {}