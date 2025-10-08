"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import { ShineBorder } from "./ui/shine-border";
import {
  IconBrandGithub,
  IconBrandGoogle,
  IconBrandOnlyfans,
} from "@tabler/icons-react";

export function SignupFormDemo({ onSuccess }: { onSuccess?: () => void }) {
  const router = useRouter();
  const { signUp, signIn, signInWithGoogle, signInWithGithub } = useAuth();
  const [isSignUp, setIsSignUp] = useState(true); // Toggle between sign up and sign in
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isSignUp) {
        await signUp(formData.email, formData.password, formData.firstName, formData.lastName);
        console.log("User signed up successfully!");
      } else {
        await signIn(formData.email, formData.password);
        console.log("User signed in successfully!");
      }
      // Call onSuccess callback and redirect
      onSuccess?.();
      router.push("/prompt");
    } catch (error: any) {
      setError(error.message || `An error occurred during ${isSignUp ? 'signup' : 'signin'}`);
      console.error("Auth error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithGoogle();
      console.log("Signed in with Google successfully!");
      // Call onSuccess callback and redirect
      onSuccess?.();
      router.push("/prompt");
    } catch (error: any) {
      setError(error.message || "An error occurred with Google sign in");
    } finally {
      setLoading(false);
    }
  };

  const handleGithubSignIn = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithGithub();
      console.log("Signed in with GitHub successfully!");
      // Call onSuccess callback and redirect
      onSuccess?.();
      router.push("/prompt");
    } catch (error: any) {
      setError(error.message || "An error occurred with GitHub sign in");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div
      className="shadow-input mx-auto w-full max-w-sm rounded-2xl p-6 relative overflow-hidden"
      style={{ backgroundColor: '#1F2023' }}>
      {/* Shiny Border */}
      <ShineBorder 
        shineColor="#3A81F5" 
        borderWidth={2}
        duration={10}
      />
      
      <h2 className="text-2xl font-bold mb-2" style={{ color: '#FFFFFF' }}>
        {isSignUp ? 'Welcome to CoWrite' : 'Welcome Back'}
      </h2>
      <p className="mb-6 max-w-sm text-sm" style={{ color: '#B3B3B3' }}>
        {isSignUp ? 'Create your account to start collaborating' : 'Sign in to continue to your account'}
      </p>

      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500/50">
          <p className="text-red-300 text-sm">{error}</p>
          {error.includes('already registered') && (
            <p className="text-blue-300 text-xs mt-2">
              💡 Try signing in with your existing account instead.
            </p>
          )}
        </div>
      )}

      <form className="mb-6" onSubmit={handleSubmit}>
        {isSignUp && (
          <div
            className="mb-4 flex flex-col space-y-4 md:flex-row md:space-y-0 md:space-x-3">
            <LabelInputContainer>
              <Label htmlFor="firstName">First name</Label>
              <Input 
                id="firstName" 
                name="firstName"
                placeholder="Tyler" 
                type="text"
                value={formData.firstName}
                onChange={handleInputChange}
                required
              />
            </LabelInputContainer>
            <LabelInputContainer>
              <Label htmlFor="lastName">Last name</Label>
              <Input 
                id="lastName" 
                name="lastName"
                placeholder="Durden" 
                type="text"
                value={formData.lastName}
                onChange={handleInputChange}
                required
              />
            </LabelInputContainer>
          </div>
        )}
        <LabelInputContainer className="mb-4">
          <Label htmlFor="email">Email Address</Label>
          <Input 
            id="email" 
            name="email"
            placeholder="projectmayhem@fc.com" 
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </LabelInputContainer>
        <LabelInputContainer className="mb-6">
          <Label htmlFor="password">Password</Label>
          <Input 
            id="password" 
            name="password"
            placeholder="••••••••" 
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            required
            minLength={6}
          />
        </LabelInputContainer>

        <div className="flex gap-3">
          <button
            className="group/btn relative block h-12 w-full rounded-lg font-medium text-white transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: isSignUp ? '#4A4A4A' : '#3A3A3A' }}
            type="submit"
            disabled={loading}>
            {loading && isSignUp ? "Creating Account..." : "Sign up →"}
            <BottomGradient />
          </button>
          
          <button
            className="group/btn relative block h-12 w-full rounded-lg font-medium text-white transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: !isSignUp ? '#4A4A4A' : '#3A3A3A' }}
            type={isSignUp ? "button" : "submit"}
            onClick={isSignUp ? () => {
              setIsSignUp(false);
              setError("");
            } : undefined}
            disabled={loading}>
            {loading && !isSignUp ? "Signing In..." : "Login →"}
            <BottomGradient />
          </button>
        </div>

        {/* Helper text */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            {isSignUp ? "Already have an account? Click Login button" : "New user? Click Sign up button"}
          </p>
        </div>

        <div
          className="my-6 h-[1px] w-full bg-gradient-to-r from-transparent via-gray-600 to-transparent" />

        <div className="flex flex-col space-y-3">
          <button
            className="group/btn relative flex h-12 w-full items-center justify-start space-x-3 rounded-lg px-4 font-medium text-white transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: '#3A3A3A' }}
            type="button"
            onClick={handleGithubSignIn}
            disabled={loading}>
            <IconBrandGithub className="h-5 w-5" style={{ color: '#FFFFFF' }} />
            <span className="text-sm" style={{ color: '#FFFFFF' }}>
              Continue with GitHub
            </span>
            <BottomGradient />
          </button>
          <button
            className="group/btn relative flex h-12 w-full items-center justify-start space-x-3 rounded-lg px-4 font-medium text-white transition-all duration-200 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: '#3A3A3A' }}
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}>
            <IconBrandGoogle className="h-5 w-5" style={{ color: '#FFFFFF' }} />
            <span className="text-sm" style={{ color: '#FFFFFF' }}>
              Continue with Google
            </span>
            <BottomGradient />
          </button>
        </div>
      </form>
    </div>
  );
}

const BottomGradient = () => {
  return (
    <>
      <span
        className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
      <span
        className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
  );
};

const LabelInputContainer = ({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex w-full flex-col space-y-2", className)}>
      {children}
    </div>
  );
};
