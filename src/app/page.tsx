"use client";

import { useEffect, useState } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAllCountry } from "@/lib/country-api";
import { Country } from "@/types/country";
import { useRouter } from "next/navigation";

export default function Home() {
  const [country, setCountry] = useState<Country[]>([]);
  const router = useRouter();

  const handleCountrySelect = (country: string) => {
    router.push(`/news?country=${country}`);
  };

  useEffect(() => {
    const fetchCountry = async () => {
      const countryData = await getAllCountry();
      console.log(countryData);
      setCountry(countryData);
    };
    fetchCountry();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Select>
        <SelectTrigger className="w-45">
          <SelectValue placeholder="Select a Country" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Select a Country</SelectLabel>
            {country.map((c, i) => (
              <SelectItem
                onClick={() => handleCountrySelect(c.cca2)}
                key={i}
                value={c.cca2}
              >
                {c.name.common}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
