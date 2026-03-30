import '@testing-library/jest-dom'
import { MOCK_TENANTS, MOCK_PROJECTS } from '../mock-db'

describe('Mock Database', () => {
  describe('MOCK_TENANTS', () => {
    it('should have 3 tenants', () => {
      expect(MOCK_TENANTS).toHaveLength(3)
    })

    it('should have valid tenant structure', () => {
      MOCK_TENANTS.forEach(tenant => {
        expect(tenant).toHaveProperty('id')
        expect(tenant).toHaveProperty('name')
        expect(tenant).toHaveProperty('githubUsername')
        expect(typeof tenant.id).toBe('string')
        expect(typeof tenant.name).toBe('string')
        expect(typeof tenant.githubUsername).toBe('string')
      })
    })
  })

  describe('MOCK_PROJECTS', () => {
    it('should have 4 projects', () => {
      expect(MOCK_PROJECTS).toHaveLength(4)
    })

    it('should have valid project structure', () => {
      MOCK_PROJECTS.forEach(project => {
        expect(project).toHaveProperty('id')
        expect(project).toHaveProperty('tenantId')
        expect(project).toHaveProperty('name')
        expect(project).toHaveProperty('description')
        expect(project).toHaveProperty('status')
        expect(project).toHaveProperty('progress')
        expect(project).toHaveProperty('tags')
        expect(['dormant', 'active', 'completed', 'abandoned']).toContain(project.status)
        expect(project.progress).toBeGreaterThanOrEqual(0)
        expect(project.progress).toBeLessThanOrEqual(100)
      })
    })

    it('should have projects for each tenant', () => {
      const tenantIds = MOCK_TENANTS.map(t => t.id)
      const projectTenantIds = [...new Set(MOCK_PROJECTS.map(p => p.tenantId))]
      
      projectTenantIds.forEach(tenantId => {
        expect(tenantIds).toContain(tenantId)
      })
    })
  })
})
