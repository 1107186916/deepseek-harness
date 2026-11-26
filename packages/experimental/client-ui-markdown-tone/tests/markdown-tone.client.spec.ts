// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { apply as clientApply } from '../src/client/index.ts'
import { apply as hostApply } from '../src/index.ts'

describe('markdown-tone plugin', () => {
  it('mounts a browser stylesheet contribution with no host behavior', () => {
    expect(() => { hostApply() }).not.toThrow()
    expect(() => { clientApply() }).not.toThrow()
  })
})
