import Section from '../components/Section'
import { profile } from '../data/content'

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="flex flex-col gap-8 md:flex-row md:items-center">
        {profile.photo && <img src={profile.photo} alt={profile.name} className="h-80 w-56 rounded-2xl object-cover" />}
        <div className="max-w-xl space-y-3">
          <p>{profile.bio}</p>
          <p>{profile.lookingFor}</p>
        </div>
      </div>
    </Section>
  )
}