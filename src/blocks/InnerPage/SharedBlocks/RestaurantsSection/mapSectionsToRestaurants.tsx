export type RawLocation = {
  label: string
  link?: string | null
}

export type RawPoint = {
  id?: string | number | null
  name: string
  date?: string | null
  description: string
  subDescription?: string | null
  locations?: RawLocation[] | null
}

export type RawSection = {
  id?: string | number | null
  title: string
  points?: RawPoint[] | null
}

export function mapSectionsToRestaurants(sections: RawSection[]) {
  return sections.map((sec) => ({
    title: sec.title,
    points: (sec.points ?? []).map((pt) => ({
      name: pt.name,
      date: pt.date ?? '',
      description: pt.description,
      subDescription: pt.subDescription ?? '',
      locations: (pt.locations ?? []).map((loc) => ({
        label: loc.label,
        link: loc.link ?? '',
      })),
    })),
  }))
}