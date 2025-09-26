'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from './logo';
import { useAuth } from '@/lib/auth-context';
import {
  LayoutDashboard,
  BookCopy,
  GraduationCap,
  PlusCircle,
  Video,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  {
    href: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
    roles: ['student', 'teacher', 'admin'],
  },
  {
    href: '/courses',
    icon: BookCopy,
    label: 'Course Catalog',
    roles: ['student', 'teacher', 'admin'],
  },
  {
    href: '/my-courses',
    icon: GraduationCap,
    label: 'My Courses',
    roles: ['student'],
  },
  {
    href: '/teacher/courses',
    icon: Video,
    label: 'My Creations',
    roles: ['teacher'],
  },
  {
    href: '/teacher/create-course',
    icon: PlusCircle,
    label: 'Create Course',
    roles: ['teacher'],
  },
  {
    href: '/admin/users',
    icon: Users,
    label: 'User Management',
    roles: ['admin'],
  },
];

export function AppSidebar() {
  const { role } = useAuth();
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map(
            (item) =>
              item.roles.includes(role || '') && (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href} passHref>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={item.label}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              )
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>{/* Can add footer content here */}</SidebarFooter>
    </Sidebar>
  );
}
