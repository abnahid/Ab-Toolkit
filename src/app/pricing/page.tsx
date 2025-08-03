
'use client';

import { Sparkles, ArrowRight, Check, Star, Zap, Shield, Bot } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';


interface AnimatedNumberProps {
  value: number;
  format: {
    style: 'currency' | 'decimal' | 'percent';
    currency?: string;
    maximumFractionDigits: number;
  };
  className?: string;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value, format, className }) => {
  const [currentValue, setCurrentValue] = useState(0);
  const animationFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const duration = 500; 

    const animate = (timestamp: DOMHighResTimeStamp) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const progress = (timestamp - startTimeRef.current) / duration;
      const easedProgress = Math.min(1, progress);

      const newValue = easedProgress * value;
      setCurrentValue(newValue);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(animate);
      } else {
        setCurrentValue(value);
        startTimeRef.current = null;
      }
    };

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    startTimeRef.current = null;
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [value]);

  const formatter = new Intl.NumberFormat('en-US', {
    style: format.style,
    currency: format.currency,
    maximumFractionDigits: format.maximumFractionDigits,
  });

  return <span className={className}>{formatter.format(currentValue)}</span>;
};

interface Plan {
  id: string;
  name: string;
  icon: React.ElementType;
  price: {
    monthly: number | string;
    yearly: number | string;
  };
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    icon: Star,
    price: {
      monthly: 'Free',
      yearly: 'Free',
    },
    description:
      'Essential tools for individuals and hobby projects getting started with SEO.',
    features: [
      '5 AI Blog Posts / month',
      'Basic Keyword Research',
      'On-Page SEO Audit (10 pages/mo)',
      'Community support',
    ],
    cta: 'Start for Free',
  },
  {
    id: 'pro',
    name: 'Pro',
    icon: Zap,
    price: {
      monthly: 9,
      yearly: 7,
    },
    description: 'Advanced AI capabilities for professionals and growing businesses.',
    features: [
      '50 AI Blog Posts / month',
      'Advanced Keyword Research',
      'Full Site SEO Audits',
      'Backlink Checker',
      'Priority email support',
    ],
    cta: 'Subscribe to Pro',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    icon: Shield,
    price: {
      monthly: 'Contact Us',
      yearly: 'Contact Us',
    },
    description: 'Tailored solutions and dedicated support for large-scale operations.',
    features: [
      'Unlimited AI Generations',
      'Plagiarism Checker',
      'Dedicated Account Manager',
      'API Access',
      'Custom Integrations',
    ],
    cta: 'Request a Demo',
  },
];

export default function PricingPage() {
  const [frequency, setFrequency] = useState<'monthly' | 'yearly'>('monthly');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
        <main className="flex-1">
            <div className="not-prose relative flex w-full flex-col gap-16 overflow-hidden px-4 py-24 text-center sm:px-8">
              <div className="absolute inset-0 -z-10 overflow-hidden bg-background">
                <div className="absolute -top-[10%] left-[50%] h-[40%] w-[60%] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
                <div className="absolute -bottom-[10%] -right-[10%] h-[40%] w-[40%] rounded-full bg-primary/5 blur-3xl" />
                <div className="absolute -bottom-[10%] -left-[10%] h-[40%] w-[40%] rounded-full bg-primary/5 blur-3xl" />
              </div>

              <div className="flex flex-col items-center justify-center gap-8">
                <div className="flex flex-col items-center space-y-2">
                  <span
                    className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1 text-sm font-medium text-foreground"
                  >
                    <Sparkles className="mr-1 h-3.5 w-3.5 animate-pulse text-primary" />
                    Pricing Plans
                  </span>
                  <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl"
                  >
                    Choose the right plan for your SEO needs
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="max-w-md pt-2 text-lg text-muted-foreground"
                  >
                    Flexible and powerful SEO plans designed to scale with your website, from personal blogs to enterprise solutions.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                >
                  <div
                    className="inline-block rounded-full bg-muted/50 p-1 shadow-sm"
                  >
                    <div className="flex bg-transparent">
                      <button
                        onClick={() => setFrequency('monthly')}
                        className={cn(
                          "inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                          frequency === 'monthly'
                            ? 'bg-background shadow-sm'
                            : 'bg-transparent text-muted-foreground hover:bg-muted/80'
                        )}
                      >
                        Monthly
                      </button>
                      <button
                        onClick={() => setFrequency('yearly')}
                        className={cn(
                          "inline-flex items-center justify-center whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                          frequency === 'yearly'
                            ? 'bg-background shadow-sm'
                            : 'bg-transparent text-muted-foreground hover:bg-muted/80'
                        )}
                      >
                        Yearly
                        <span
                          className="ml-2 inline-flex items-center rounded-full border border-transparent bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/15"
                        >
                          20% off
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.div>

                <div className="mt-8 grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
                  {plans.map((plan, index) => (
                    <motion.div
                      key={plan.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                      whileHover={{ y: -5 }}
                      className="flex"
                    >
                      <Card
                        className={cn(
                          'relative h-full w-full bg-card text-left transition-all duration-300 hover:shadow-lg',
                          plan.popular
                            ? 'shadow-md ring-2 ring-primary/50 dark:shadow-primary/10'
                            : 'hover:border-primary/30',
                          plan.popular &&
                            'bg-gradient-to-b from-primary/[0.03] to-transparent',
                        )}
                      >
                        {plan.popular && (
                          <div className="absolute -top-3 left-0 right-0 mx-auto w-fit">
                            <span className="inline-flex items-center rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground shadow-sm">
                              <Sparkles className="mr-1 h-3.5 w-3.5" />
                              Most Popular
                            </span>
                          </div>
                        )}
                        <CardHeader className={cn('pb-4', plan.popular && 'pt-8')}>
                          <div className="flex items-center gap-2">
                            <div
                              className={cn(
                                'flex h-8 w-8 items-center justify-center rounded-full',
                                plan.popular
                                  ? 'bg-primary/10 text-primary'
                                  : 'bg-secondary text-foreground',
                              )}
                            >
                              <plan.icon className="h-4 w-4" />
                            </div>
                            <CardTitle
                              className={cn(
                                'text-xl font-bold',
                                plan.popular && 'text-primary',
                              )}
                            >
                              {plan.name}
                            </CardTitle>
                          </div>
                          <CardDescription className="mt-3 space-y-2">
                            <p className="text-sm">{plan.description}</p>
                            <div className="pt-2">
                              {typeof plan.price[frequency] === 'number' ? (
                                <div className="flex items-baseline">
                                  <AnimatedNumber
                                    className={cn(
                                      'text-3xl font-bold',
                                      plan.popular ? 'text-primary' : 'text-foreground',
                                    )}
                                    format={{
                                      style: 'currency',
                                      currency: 'USD',
                                      maximumFractionDigits: 0,
                                    }}
                                    value={plan.price[frequency] as number}
                                  />
                                  <span className="ml-1 text-sm text-muted-foreground">
                                    /month, billed {frequency}
                                  </span>
                                </div>
                              ) : (
                                <span
                                  className={cn(
                                    'text-2xl font-bold',
                                    plan.popular ? 'text-primary' : 'text-foreground',
                                  )}
                                >
                                  {plan.price[frequency]}
                                </span>
                              )}
                            </div>
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-3 pb-6">
                          {plan.features.map((feature, featureIndex) => (
                            <motion.div
                              key={featureIndex}
                              initial={{ opacity: 0, x: -5 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.3, delay: 0.5 + featureIndex * 0.05 }}
                              className="flex items-center gap-2 text-sm"
                            >
                              <div
                                className={cn(
                                  'flex h-5 w-5 items-center justify-center rounded-full',
                                  plan.popular
                                    ? 'bg-primary/10 text-primary'
                                    : 'bg-secondary text-secondary-foreground',
                                )}
                              >
                                <Check className="h-3.5 w-3.5" />
                              </div>
                              <span
                                className={
                                  plan.popular
                                    ? 'text-foreground'
                                    : 'text-muted-foreground'
                                }
                              >
                                {feature}
                              </span>
                            </motion.div>
                          ))}
                        </CardContent>
                        <CardFooter>
                          <Button
                            className={cn('w-full group',
                              plan.popular ? '' : 'border border-input bg-background hover:border-primary/30 hover:bg-primary/5 hover:text-primary'
                            )}
                            variant={plan.popular ? 'default' : 'outline'}
                          >
                            {plan.cta}
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </Button>
                        </CardFooter>

                        {plan.popular ? (
                          <>
                            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1/2 rounded-b-lg bg-gradient-to-t from-primary/[0.05] to-transparent" />
                            <div className="pointer-events-none absolute inset-0 rounded-lg border border-primary/20" />
                          </>
                        ) : (
                          <div className="pointer-events-none absolute inset-0 rounded-lg border border-transparent opacity-0 transition-opacity duration-300 hover:border-primary/10 hover:opacity-100" />
                        )}
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
        </main>
      <Footer />
    </div>
  );
}
