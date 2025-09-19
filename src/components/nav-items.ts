import { BrainCircuit, FlaskConical, Link as LinkIcon, Home, ShieldCheck, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
    href: string;
    label: string;
    icon: LucideIcon;
    description: string;
}

export const navItems: NavItem[] = [
  { 
    href: '/dashboard', 
    label: 'Dashboard', 
    icon: Home,
    description: 'Overview of the HealthTest AI platform and features.'
  },
  { 
    href: '/regulatory-reasoning', 
    label: 'Regulatory Reasoning', 
    icon: BrainCircuit,
    description: 'AI understands the intent behind regulations, not just the text.'
  },
  { 
    href: '/adversarial-testing', 
    label: 'Adversarial Testing', 
    icon: FlaskConical,
    description: 'Generates tests to find safety-critical system failures.'
  },
  { 
    href: '/compliance-harmonization', 
    label: 'Compliance Harmonizer', 
    icon: ShieldCheck,
    description: 'Validates against multiple regulatory frameworks and detects conflicts.'
  },
  { 
    href: '/human-factors', 
    label: 'Human Factors', 
    icon: Users,
    description: 'Analyzes UI/UX for human error potential and generates tests.'
  },
  { 
    href: '/alm-integration', 
    label: 'ALM Integration', 
    icon: LinkIcon,
    description: 'Connect with tools like Jira for requirements definition.'
  },
];
