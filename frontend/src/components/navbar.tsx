"use client";

import * as React from "react";
import { Moon, Sun, Monitor, Palette, LogIn, Globe } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function Navbar() {
  const { setTheme } = useTheme();
  const [isLoginOpen, setIsLoginOpen] = React.useState(false);
  const [isSignup, setIsSignup] = React.useState(false);

  return (
    <nav className="border-b bg-background/95 backdrop-blur sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-6xl">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
            <Monitor className="h-5 w-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">VidForge</span>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          {/* 🔥 Theme Button (Desktop Only) */}
          <div className="hidden md:block">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full w-9 h-9"
                  />
                }
              >
                <Palette className="h-4 w-4" />
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  <Sun className="mr-2 h-4 w-4" />
                  Light
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  <Moon className="mr-2 h-4 w-4" />
                  Pure Black
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => setTheme("theme-blue-ocean")}>
                  <div className="mr-2 h-4 w-4 rounded-full bg-[#1e293b]" />
                  Blue Ocean
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => setTheme("theme-warm-yellow")}>
                  <div className="mr-2 h-4 w-4 rounded-full bg-[#fef08a]" />
                  Warm Yellow
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Login / Signup + Mobile Menu */}
          <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center gap-2">
              <DialogTrigger render={<Button variant="ghost" onClick={() => setIsSignup(false)} />}>
                Log in
              </DialogTrigger>

              <DialogTrigger render={<Button onClick={() => setIsSignup(true)} />}>
                Sign up
              </DialogTrigger>
            </div>

            {/* 📱 Mobile Menu */}
            <div className="md:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<Button variant="outline" size="icon" />}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <line x1="4" x2="20" y1="12" y2="12" />
                    <line x1="4" x2="20" y1="6" y2="6" />
                    <line x1="4" x2="20" y1="18" y2="18" />
                  </svg>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-48">
                  
                  {/* Auth */}
                  <DropdownMenuItem onClick={() => { setIsSignup(false); setIsLoginOpen(true); }}>
                    <LogIn className="mr-2 h-4 w-4" />
                    Log in
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => { setIsSignup(true); setIsLoginOpen(true); }}>
                    Sign up
                  </DropdownMenuItem>

                  {/* Divider */}
                  <div className="border-t my-2" />

                  {/* Theme Options */}
                  <DropdownMenuItem onClick={() => setTheme("light")}>
                    <Sun className="mr-2 h-4 w-4" />
                    Light
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => setTheme("dark")}>
                    <Moon className="mr-2 h-4 w-4" />
                    Pure Black
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => setTheme("theme-blue-ocean")}>
                    <div className="mr-2 h-4 w-4 rounded-full bg-[#1e293b]" />
                    Blue Ocean
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={() => setTheme("theme-warm-yellow")}>
                    <div className="mr-2 h-4 w-4 rounded-full bg-[#fef08a]" />
                    Warm Yellow
                  </DropdownMenuItem>

                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Dialog */}
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>
                  {isSignup ? "Create an account" : "Welcome back"}
                </DialogTitle>
                <DialogDescription>
                  {isSignup
                    ? "Enter your details to create your VidForge account."
                    : "Enter your credentials to access your account."}
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <Button variant="outline" className="w-full flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Continue with Google
                </Button>

                <div className="grid gap-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="m@example.com" />
                </div>

                <div className="grid gap-2">
                  <Label>Password</Label>
                  <Input type="password" />
                </div>

                <Button className="w-full">
                  {isSignup ? "Sign Up" : "Log In"}
                </Button>
              </div>
            </DialogContent>

          </Dialog>
        </div>
      </div>
    </nav>
  );
}