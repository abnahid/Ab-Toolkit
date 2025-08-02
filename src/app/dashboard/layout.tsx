import { Search, Bot, FileCode, FileText, BarChart2, CheckSquare, Globe, Clock, Lightbulb } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import Link from 'next/link';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
            <div className="flex items-center gap-2 p-2">
                <Bot className="w-8 h-8 text-primary" />
                <h1 className="text-xl font-bold">SEO Toolkit</h1>
            </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="XML Sitemap Generator">
                    <Link href="#"><FileCode />XML Sitemap Generator</Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Robots.txt Generator">
                    <Link href="#"><FileText />Robots.txt Generator</Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Blog Generator" isActive={true}>
                    <Link href="/dashboard/blog-generator"><Bot />Blog Generator</Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Pixel Checker">
                    <Link href="#"><CheckSquare />Pixel Checker</Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Keyword Research">
                    <Link href="#"><BarChart2 />Keyword Research</Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="DA/PA Checker">
                    <Link href="#"><Globe />DA/PA Checker</Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Domain Age">
                    <Link href="#"><Clock />Domain Age</Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Keyword Suggestions">
                    <Link href="#"><Lightbulb />Keyword Suggestions</Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
            {/* Can add user profile here later */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
         <header className="flex items-center justify-between p-4 border-b">
            <div><SidebarTrigger/></div>
            <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                    type="search"
                    placeholder="Search for a tool..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg border bg-background"
                />
            </div>
         </header>
        {children}
    </SidebarInset>
    </SidebarProvider>
  );
}
