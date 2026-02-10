import type { Tool } from '../data/tools';

/**
 * Generate a tracked affiliate URL with UTM parameters.
 * Falls back to the tool's website if no affiliate URL is set.
 */
export function getAffiliateUrl(
  tool: Tool,
  page: string,
  position: string = 'cta'
): string {
  const baseUrl = tool.affiliateUrl || tool.website;
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}utm_source=stackpicker&utm_medium=affiliate&utm_campaign=${encodeURIComponent(page)}&utm_content=${encodeURIComponent(position)}`;
}

/**
 * Check if a tool has an active affiliate program.
 */
export function hasAffiliateProgram(tool: Tool): boolean {
  return tool.affiliateNetwork !== 'none' && tool.affiliateUrl !== '';
}

/**
 * Get the rel attribute for affiliate links.
 * Uses "noopener sponsored" for tools with affiliate programs,
 * "noopener" for direct links.
 */
export function getAffiliateLinkRel(tool: Tool): string {
  return tool.affiliateNetwork !== 'none' ? 'noopener sponsored' : 'noopener';
}
