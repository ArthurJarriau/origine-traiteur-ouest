import { Input, Label } from "@/components/ui/Input";

export function StepLocation({
  venue,
  city,
  postalCode,
  onVenueChange,
  onCityChange,
  onPostalCodeChange,
}: {
  venue: string;
  city: string;
  postalCode: string;
  onVenueChange: (venue: string) => void;
  onCityChange: (city: string) => void;
  onPostalCodeChange: (postalCode: string) => void;
}) {
  return (
    <div>
      <div className="mb-2 text-[13px] font-medium text-brown-200">
        Étape 4 / 7
      </div>
      <h3 className="mb-8 font-display text-[34px] font-semibold">
        Où se déroule la réception ?
      </h3>
      <div className="flex max-w-[520px] flex-col gap-5">
        <div>
          <Label>Lieu / nom du domaine</Label>
          <Input
            placeholder="Ex : Domaine de la Garenne"
            value={venue}
            onChange={(e) => onVenueChange(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-[2fr_1fr] gap-4">
          <div>
            <Label>Ville</Label>
            <Input
              placeholder="Nantes"
              value={city}
              onChange={(e) => onCityChange(e.target.value)}
            />
          </div>
          <div>
            <Label>Code postal</Label>
            <Input
              placeholder="44000"
              value={postalCode}
              onChange={(e) => onPostalCodeChange(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
