import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import SectionHeader from '@/components/SectionHeader';
import { CONTACT_TOPICS, PROFILE } from '@/data/portfolioData';

const MIN_NAME_LENGTH = 2;
const MIN_SUBJECT_LENGTH = 5;
const MIN_MESSAGE_LENGTH = 10;
const COPY_RESET_MS = 2000;

const contactFormSchema = z.object({
  name: z
    .string()
    .min(MIN_NAME_LENGTH, { message: `Name must be at least ${MIN_NAME_LENGTH} characters.` }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z
    .string()
    .min(MIN_SUBJECT_LENGTH, { message: `Subject must be at least ${MIN_SUBJECT_LENGTH} characters.` }),
  message: z
    .string()
    .min(MIN_MESSAGE_LENGTH, { message: `Message must be at least ${MIN_MESSAGE_LENGTH} characters.` }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const ContactSection: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const handleCopyValue = async (field: 'email' | 'phone', value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      toast({
        title: `${label} copied`,
        description: value,
      });
      window.setTimeout(() => setCopiedField(null), COPY_RESET_MS);
    } catch {
      toast({
        title: 'Clipboard unavailable',
        description: value,
      });
    }
  };

  const applyTopicPrefix = (prefix: string) => {
    const current = form.getValues('subject').trim();
    const cleaned = CONTACT_TOPICS.reduce(
      (acc, topic) => (acc.startsWith(topic.subjectPrefix) ? acc.slice(topic.subjectPrefix.length) : acc),
      current,
    );
    form.setValue('subject', `${prefix}${cleaned}`, { shouldValidate: false });
  };

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);

    try {
      const payload = {
        access_key: PROFILE.web3FormsAccessKey,
        subject: data.subject,
        name: data.name,
        email: data.email,
        message: data.message,
        from_name: data.name,
        from_email: data.email,
        reply_to: data.email,
        to: PROFILE.email,
      };

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        toast({
          title: 'Message sent',
          description: "Thanks for reaching out—I'll reply as soon as possible.",
        });
        form.reset();
      } else {
        toast({
          title: 'Failed to send',
          description: result.message || 'Please try again or email me directly.',
          variant: 'destructive',
        });
      }
    } catch {
      toast({
        title: 'Network error',
        description: 'Unable to send right now. You can reach me directly via email.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeader
          index="06"
          eyebrow="Contact"
          title="Let’s build something meaningful"
          description="Open to impactful engineering collaborations, product discussions, and full-stack software opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Form Column */}
          <motion.div
            className="rounded-xl bg-card border border-border p-6 sm:p-8 flex flex-col justify-between h-full"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4 }}
          >
            <div className="mb-6">
              <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2.5">
                Quick Topic
              </div>
              <div className="flex flex-wrap gap-2">
                {CONTACT_TOPICS.map((topic) => (
                  <button
                    key={topic.label}
                    type="button"
                    onClick={() => applyTopicPrefix(topic.subjectPrefix)}
                    className="px-3 py-1.5 rounded-md bg-surface border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                  >
                    {topic.label}
                  </button>
                ))}
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">Name</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            className="bg-surface border-border h-11"
                            placeholder="Your name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground">Email</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="email"
                            className="bg-surface border-border h-11"
                            placeholder="you@company.com"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-foreground">Subject</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          className="bg-surface border-border h-11"
                          placeholder="What would you like to discuss?"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-foreground">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          rows={5}
                          className="bg-surface border-border resize-none"
                          placeholder="Share context, timeline, or project details..."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={isSubmitting} size="lg" className="w-full sm:w-auto">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>

          {/* Direct Contact Card */}
          <motion.div
            className="rounded-xl bg-card border border-border p-6 sm:p-8 flex flex-col justify-between gap-6 h-full"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-foreground">Direct Channels</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Prefer direct outreach? Copy my email or connect on LinkedIn and GitHub.
                </p>
              </div>

              <div className="space-y-3.5">
              {/* Email row */}
              <div className="rounded-lg bg-surface border border-border p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-md bg-primary/10 text-primary shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-muted-foreground">Email</div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-foreground hover:text-primary truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleCopyValue('email', PROFILE.email, 'Email')}
                  aria-label="Copy email address"
                  className="shrink-0 h-8 w-8"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>

              {/* Phone row */}
              <div className="rounded-lg bg-surface border border-border p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-md bg-primary/10 text-primary shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-muted-foreground">Phone</div>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="text-sm font-medium text-foreground hover:text-primary block"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleCopyValue('phone', PROFILE.phone, 'Phone number')}
                  aria-label="Copy phone number"
                  className="shrink-0 h-8 w-8"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>

              {/* Location row */}
              <div className="rounded-lg bg-surface border border-border p-4 flex items-center gap-3">
                <div className="p-2 rounded-md bg-primary/10 text-primary shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-mono text-muted-foreground">Base Location</div>
                  <div className="text-sm font-medium text-foreground">{PROFILE.location}</div>
                </div>
              </div>

              {/* Availability & Response Note */}
              <div className="rounded-lg bg-surface/70 border border-border/80 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>Typically responds within 24 hours</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Based in Pune, Maharashtra (IST · UTC+5:30). Available for technical discussions, product builds, and engineering opportunities.
                </p>
              </div>
            </div>
            </div>

            <div className="pt-5 border-t border-border flex items-center justify-between gap-4">
              <span className="text-xs font-mono text-muted-foreground">Social Profiles</span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" asChild>
                  <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-3.5 w-3.5 mr-1.5" />
                    LinkedIn
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer">
                    <Github className="h-3.5 w-3.5 mr-1.5" />
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
