import { Input, Label } from "@/components/ui/Input";

export function StepContact({
  fullName,
  email,
  phone,
  onFullNameChange,
  onEmailChange,
  onPhoneChange,
}: {
  fullName: string;
  email: string;
  phone: string;
  onFullNameChange: (fullName: string) => void;
  onEmailChange: (email: string) => void;
  onPhoneChange: (phone: string) => void;
}) {
  return (
    <div>
      <div className="mb-2 text-[13px] font-medium text-brown-200">
        Étape 6 / 7
      </div>
      <h3 className="mb-8 font-display text-[34px] font-semibold">
        Vos coordonnées
      </h3>
      <div className="flex max-w-[520px] flex-col gap-5">
        <div>
          <Label>Nom complet</Label>
          <Input
            placeholder="Prénom Nom"
            value={fullName}
            onChange={(e) => onFullNameChange(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label>Email</Label>
            <Input
              placeholder="vous@email.fr"
              type="email"
              value={email}
              onChange={(e) => onEmailChange(e.target.value)}
            />
          </div>
          <div>
            <Label>Téléphone</Label>
            <Input
              placeholder="06 12 34 56 78"
              type="tel"
              value={phone}
              onChange={(e) => onPhoneChange(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
