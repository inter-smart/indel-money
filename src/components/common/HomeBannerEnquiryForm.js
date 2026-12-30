"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Image from "next/image";

import { Button } from "../ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { SearchableSelect } from "../ui/searchable-select";

// Sanitize input - strip HTML tags, stray angle brackets, and trim
function sanitizeInput(value) {
  if (typeof value !== "string") return value;
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

// Check for HTML tags or dangerous XSS/SQLi patterns
function hasMaliciousContent(value) {
  if (typeof value !== "string") return false;

  const dangerousPatterns = [
    /<[^>]*>/,
    /[<>]/,
    /javascript\s*:/i,
    /vbscript\s*:/i,
    /data\s*:\s*text\/html/i,
    /on\w+\s*=/i,
    /expression\s*\(/i,
    /eval\s*\(/i,
    /alert\s*\(/i,
    /confirm\s*\(/i,
    /prompt\s*\(/i,
    /document\s*\./i,
    /window\s*\./i,
    /String\.fromCharCode/i,
    /&#x?[0-9a-f]+;/i,
    /%3c|%3e/i,
    /\b(union\s+select|select\s+.+\s+from|insert\s+into|drop\s+table|delete\s+from|--\s|;--)\b/i,
  ];

  return dangerousPatterns.some((pattern) => pattern.test(value));
}

// Only letters, numbers, spaces, and common name punctuation allowed
function isValidNameFormat(value) {
  if (typeof value !== "string") return false;
  return /^[a-zA-Z0-9\s.,'-]+$/.test(value);
}

const formSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Your Name must be at least 2 characters." })
    .max(100, { message: "Your Name is too long." })
    .refine((val) => !hasMaliciousContent(val), { message: "Your Name contains invalid characters." })
    .refine((val) => isValidNameFormat(val), {
      message: "Your Name can only contain letters, numbers, spaces, and . , ' -",
    }),
  phone: z.string().regex(/^\+?\d{10,15}$/, { message: "Contact Number must be 10-15 digits." }),
  stateId: z.string().min(1, { message: "Please select a state." }),
  pincode: z.string().regex(/^([1-9]\d{5})?$/, { message: "Pincode must be 6 digits." }),
});

const itemClass = "relative mb-[10px] sm:mb-2 xl:mb-3 3xl:mb-5";
const iconClass =
  "w-[18px] sm:w-[14px] xl:w-[16px] 3xl:w-[18px] h-auto absolute left-[15px] -translate-y-1/2 top-[calc(35px/2)] sm:top-[calc(30px/2)] xl:top-[calc(35px/2)] 2xl:top-[calc(40px/2)] 3xl:top-[calc(48px/2)] pointer-events-none";

// handleSubmit resolves to true on success; the fields are kept otherwise
export default function HomeBannerEnquiryForm({ handleSubmit, states }) {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", phone: "", stateId: "", pincode: "" },
  });
  const { isSubmitting } = form.formState;

  async function onSubmit(values) {
    const saved = await handleSubmit({ ...values, name: sanitizeInput(values.name) });
    if (saved) form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem className={itemClass}>
              <Image src="/images/enquiry-yourName.svg" width={0} height={0} sizes="18px" className={iconClass} alt="Your Name" />
              <FormControl>
                <Input className="pl-[40px] bg-white border-white" placeholder="Your Name *" aria-required="true" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem className={itemClass}>
              <Image src="/images/enquiry-contactNumber.svg" width={0} height={0} sizes="18px" className={iconClass} alt="Contact Number" />
              <FormControl>
                <Input className="pl-[40px] bg-white border-white" placeholder="Contact Number *" aria-required="true" type="tel" maxLength={16} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="stateId"
          render={({ field }) => (
            <FormItem className={itemClass}>
              {/* Shows 5 states at a time (5 x 28px rows); the rest scroll. */}
              <SearchableSelect
                value={field.value}
                onValueChange={field.onChange}
                options={(states ?? []).map((state) => ({
                  value: String(state.id),
                  label: state.state_name,
                }))}
                placeholder="Select state *"
                emptyText="No state found"
                invalid={!!form.formState.errors.stateId}
                className="bg-white border-white"
                contentClassName="bg-white border-white [&_[data-slot=command-list]]:max-h-[140px] [&_[data-slot=command-item]]:h-[28px]"
              />
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="pincode"
          render={({ field }) => (
            <FormItem className={itemClass}>
              <FormControl>
                <Input className="bg-white border-white" placeholder="Pincode (optional)" inputMode="numeric" maxLength={6} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          className="btn btn-base2 ml-auto block max-w-[100px] sm:max-w-[80px] lg:max-w-[75px] xl:max-w-[95px] 2xl:max-w-[115px] 3xl:max-w-[140px]"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </Button>
      </form>
    </Form>
  );
}
