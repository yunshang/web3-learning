# Solidity 编程指南

## 一、语言概述

Solidity 是以太坊智能合约的主要编程语言，语法受 JavaScript、C++ 和 Python 影响。
- 静态类型、支持继承、库和复杂用户定义类型
- 编译为 EVM 字节码
- 当前稳定版本：0.8.x（内置溢出检查）

---

## 二、基础语法速查

### 合约结构
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyToken is ERC20 {
    constructor() ERC20("MyToken", "MTK") {
        _mint(msg.sender, 1000000 * 10**decimals());
    }
}
```

### 数据类型
```solidity
// 值类型
bool isActive = true;
uint256 balance = 100;          // 无符号整数
int256 temp = -10;              // 有符号整数
address wallet = 0x123...;      // 地址
bytes32 hash = keccak256(...);  // 定长字节

// 引用类型
string name = "Hello";          // 动态字符串
bytes data = hex"00FF";         // 动态字节
uint[] numbers;                 // 动态数组
mapping(address => uint) balances;  // 映射

// 结构体
struct User {
    string name;
    uint age;
    address wallet;
}

// 枚举
enum Status { Pending, Active, Closed }
```

### 函数与修饰器
```solidity
// 函数可见性
function deposit() public payable { ... }     // 外部可调用，可接收 ETH
function _internal() internal { ... }         // 仅内部/继承可调用
function _private() private { ... }           // 仅当前合约可调用
function getInfo() external view returns (uint) { ... }  // 只读

// 修饰器
modifier onlyOwner() {
    require(msg.sender == owner, "Not owner");
    _;
}

function withdraw() public onlyOwner {
    // ...
}
```

### 事件
```solidity
event Transfer(address indexed from, address indexed to, uint256 value);

function transfer(address to, uint256 amount) public {
    // ... 转账逻辑
    emit Transfer(msg.sender, to, amount);
}
```

---

## 三、核心模式

### 1. ERC-20 代币
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MyToken is ERC20, Ownable {
    constructor() ERC20("MyToken", "MTK") Ownable(msg.sender) {}

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
}
```

### 2. ERC-721 NFT
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MyNFT is ERC721, Ownable {
    uint256 private _tokenIdCounter;

    constructor() ERC721("MyNFT", "MNFT") Ownable(msg.sender) {}

    function mint(address to) public onlyOwner returns (uint256) {
        uint256 tokenId = _tokenIdCounter++;
        _mint(to, tokenId);
        return tokenId;
    }
}
```

### 3. 合约间交互
```solidity
interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract Interactor {
    function getTokenBalance(address token, address account) external view returns (uint256) {
        return IERC20(token).balanceOf(account);
    }
}
```

### 4. 可升级合约（代理模式）
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";

contract MyContractV1 is Initializable {
    uint256 public value;
    address public owner;

    function initialize(uint256 _value, address _owner) public initializer {
        value = _value;
        owner = _owner;
    }

    function setValue(uint256 _value) external {
        require(msg.sender == owner);
        value = _value;
    }
}
```

---

## 四、常见安全漏洞

### 1. 重入攻击（Reentrancy）
```solidity
// ❌ 错误示范
function withdraw() public {
    uint bal = balances[msg.sender];
    (bool success, ) = msg.sender.call{value: bal}("");  // 外部调用在状态更新前
    require(success);
    balances[msg.sender] = 0;  // 状态更新在外部调用后
}

// ✅ 正确做法（Checks-Effects-Interactions）
function withdraw() public {
    uint bal = balances[msg.sender];
    balances[msg.sender] = 0;  // 先更新状态
    (bool success, ) = msg.sender.call{value: bal}("");
    require(success);
}

// ✅ 或使用 ReentrancyGuard
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract MyContract is ReentrancyGuard {
    function withdraw() public nonReentrant { ... }
}
```

### 2. 整数溢出（Solidity 0.8+ 已内置检查）
```solidity
// Solidity 0.8+ 自动 revert，无需 SafeMath
uint8 x = 255;
x += 1;  // 自动 revert
```

### 3. 前端运行（Front-running）
- 使用 commit-reveal 方案
- 使用 Flashbots Protect
- 设置滑点保护

### 4. 访问控制缺失
```solidity
// ❌ 任何人都能调用
function mint(address to) public { _mint(to, 100); }

// ✅ 使用 Ownable
function mint(address to) public onlyOwner { _mint(to, 100); }
```

---

## 五、Gas 优化技巧

1. **使用 `unchecked` 块**：已知安全时跳过溢出检查
2. **打包存储槽**：将多个小变量放入同一个 256-bit 槽
3. **使用 `calldata` 替代 `memory`**：只读参数用 calldata
4. **短路求值**：将更容易失败的条件放前面
5. **事件 vs 存储**：不需要链上读取的数据用事件
6. **批量操作**：减少交易次数
7. **immutable/constant**：编译时确定的值

---

## 六、学习资源

| 资源 | 链接 | 说明 |
|------|------|------|
| Solidity 官方文档 | https://docs.soliditylang.org/ | 权威参考 |
| CryptoZombies | https://cryptozombies.io/ | 互动式入门 |
| Solidity by Example | https://solidity-by-example.org/ | 示例驱动 |
| OpenZeppelin 文档 | https://docs.openzeppelin.com/ | 标准库参考 |
| Ethernaut | https://ethernaut.openzeppelin.com/ | 安全挑战 |
| Damn Vulnerable DeFi | https://www.damnvulnerabledefi.xyz/ | DeFi 安全 |
| Patrick Collins 课程 | https://www.youtube.com/watch?v=gyMwXuJrbJQ | 全面免费课程 (32h) |
| Alchemy University | https://university.alchemy.com/ | 项目驱动 |
| Cyfrin Updraft | https://updraft.cyfrin.io/ | 从零到审计 |
| Foundry Book | https://book.getfoundry.sh/ | Foundry 深度参考 |
