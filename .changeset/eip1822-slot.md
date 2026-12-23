---
'@1001-digital/proxies': patch
---

Correct `EIP1822_PROXIABLE_SLOT` to `keccak256('PROXIABLE')` (`0xc5f1…bcf7`). The previous value was a different slot, so `detectEip1822` never matched a real EIP-1822 proxy.
