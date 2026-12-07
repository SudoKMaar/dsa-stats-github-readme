"use client";
import * as z from "zod";
import axios from "axios";
import Link from "next/link";
import { useState } from "react";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";
import { contactFormSchema } from "@/lib/contact-schema";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CardDescription, CardHeader } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export const ContactForm = () => {
  const [submitting, setSubmitting] = useState<boolean>(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      description: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof contactFormSchema>) => {
    setSubmitting(true);
    const { name, email, subject, description } = values;
    try {
      const response = await axios.post(
        "/api/contact",
        {
          name: name,
          email: email,
          subject: subject,
          description: description,
        }
      );

      if (response.status === 200) {
        toast({
          title: "Message Sent",
          duration: 2000,
        });
        form.reset();
      } else {
        toast({
          variant: "destructive",
          title: "An error occurred",
        });
      }
    } catch (error) {
      if (error instanceof Error) {
        toast({
          variant: "destructive",
          title: "An error occurred",
          description: `${error.message}`,
        });
      } else {
        toast({
          variant: "destructive",
          title: "An error occurred",
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <CardHeader className="text-center">
        <h1 className="text-4xl font-semibold leading-none tracking-tight">
          Contact Us
        </h1>
        <CardDescription className="text-base sm:text-lg xl:text-xl">
          We value your feedback and inquiries. Please share your thoughts about
          our website, services, or any other aspect you&apos;d like to
          highlight. Your input helps us improve and serve you better.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className={cn("grid items-start gap-y-2 ")}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <div>
                    <FormLabel>Name</FormLabel>
                  </div>
                  <FormControl>
                    <Input
                      className="border-muted-background"
                      placeholder="Your Name"
                      {...field}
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
                  <div>
                    <FormLabel>Email</FormLabel>
                  </div>
                  <FormControl>
                    <Input
                      className="border-muted-background"
                      placeholder="Your email address"
                      {...field}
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
                <div>
                  <FormLabel>Subject</FormLabel>
                </div>
                <FormControl>
                  <Input
                    className="border-muted-background"
                    placeholder="Subject for your contact"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <div>
                  <FormLabel>Description</FormLabel>
                  {/* <FormDescription className="text-muted">
                   Describe your query in detail
                  </FormDescription> */}
                </div>
                <FormControl>
                  <Textarea
                    className="border-muted-background"
                    {...field}
                    placeholder="Describe your query in detail"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button disabled={submitting} className="h-11" type="submit">
            <div className="flex flex-row items-center justify-center text-lg text-center align-middle">
              {submitting ? "Sending" : "Send"}
              <Send className="w-4 h-4 ml-2" />
            </div>
          </Button>
        </form>
      </Form>
    </>
  );
};
