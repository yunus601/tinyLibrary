import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

export default function Form() {
  return (
    <form
      className="space-y-8 shadow-lg rounded-lg py-4 px-4 sm:py-6 sm:px-6 lg:py-8 lg:px-8"
      onSubmit={(e) => e.preventDefault()}
    >
      <FieldSet>
        <FieldLegend className="text-2xl font-semibold mb-6">
          Lets hear from you
        </FieldLegend>

        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="firstName">First Name</FieldLabel>
            <Input id="firstName" autoComplete="off" placeholder="Evil" />
          </Field>
          <Field>
            <FieldLabel htmlFor="lastName">Last Name</FieldLabel>
            <Input
              id="lastName"
              autoComplete="off"
              aria-invalid
              placeholder="Rabbit"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              autoComplete="off"
              aria-invalid
              placeholder="Email"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="suggestions">suggestions</FieldLabel>
            <div>
              <Textarea
                placeholder="Tell us what to add and why it belongs on the shelf…"
                className="focus-visible::ring-1 focus-visible::ring-orange-300"
                id="suggestions"
              />
            </div>
          </Field>
          <Field orientation="horizontal">
            <Switch id="newsletter" />
            <FieldLabel htmlFor="newsletter">
              Subscribe to the newsletter
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
