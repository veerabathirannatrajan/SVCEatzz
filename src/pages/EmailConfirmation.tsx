import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";

const EmailConfirmation = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const handleEmailConfirmation = async () => {
      try {
        const { data, error } = await supabase.auth.verifyOtp({
          token_hash: searchParams.get('token_hash') || '',
          type: 'email'
        });

        if (error) {
          throw error;
        }

        if (data.user) {
          setStatus('success');
          setMessage('Email confirmed successfully! Redirecting to dashboard...');
          toast.success('Email confirmed successfully!');
          
          // Redirect to appropriate dashboard based on user type
          setTimeout(async () => {
            // Check if user is a worker
            const { data: worker } = await supabase
              .from("canteen_workers")
              .select("*")
              .eq("id", data.user.id)
              .single();
            
            if (worker) {
              navigate("/worker/dashboard");
            } else {
              navigate("/customer/dashboard");
            }
          }, 2000);
        }
      } catch (error: any) {
        console.error('Email confirmation error:', error);
        setStatus('error');
        setMessage(error.message || 'Failed to confirm email');
        toast.error('Email confirmation failed');
      }
    };

    if (searchParams.get('token_hash')) {
      handleEmailConfirmation();
    } else {
      setStatus('error');
      setMessage('Invalid confirmation link');
    }
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Email Confirmation</CardTitle>
          <CardDescription>
            {status === 'loading' && 'Confirming your email...'}
            {status === 'success' && 'Email confirmed successfully!'}
            {status === 'error' && 'Confirmation failed'}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          {status === 'loading' && (
            <div className="flex justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          
          {status === 'success' && (
            <div className="flex justify-center">
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          )}
          
          {status === 'error' && (
            <div className="flex justify-center">
              <XCircle className="h-8 w-8 text-red-500" />
            </div>
          )}
          
          <p className="text-sm text-muted-foreground">{message}</p>
          
          {status === 'error' && (
            <Button 
              onClick={() => navigate('/')} 
              className="w-full"
            >
              Go to Home
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default EmailConfirmation;
