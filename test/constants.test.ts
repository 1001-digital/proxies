import { describe, it, expect } from 'vitest'
import { keccak_256 } from '@noble/hashes/sha3'
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils'
import {
  EIP1822_PROXIABLE_SLOT,
  EIP1967_ADMIN_SLOT,
  EIP1967_BEACON_SLOT,
  EIP1967_IMPL_SLOT,
  ZEPPELINOS_ADMIN_SLOT,
  ZEPPELINOS_IMPL_SLOT,
} from '../src'

const hash = (label: string) => BigInt('0x' + bytesToHex(keccak_256(utf8ToBytes(label))))
const toSlot = (value: bigint) => '0x' + value.toString(16).padStart(64, '0')

describe('storage slots', () => {
  it.each([
    ['PROXIABLE', EIP1822_PROXIABLE_SLOT],
    ['org.zeppelinos.proxy.implementation', ZEPPELINOS_IMPL_SLOT],
    ['org.zeppelinos.proxy.admin', ZEPPELINOS_ADMIN_SLOT],
  ])('is the hash of %s', (label, slot) => {
    expect(slot).toBe(toSlot(hash(label)))
  })

  it.each([
    ['eip1967.proxy.implementation', EIP1967_IMPL_SLOT],
    ['eip1967.proxy.beacon', EIP1967_BEACON_SLOT],
    ['eip1967.proxy.admin', EIP1967_ADMIN_SLOT],
  ])('is the hash of %s minus one', (label, slot) => {
    expect(slot).toBe(toSlot(hash(label) - 1n))
  })
})
