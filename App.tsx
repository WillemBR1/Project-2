
import React, { useState } from 'react';
import { Button } from './components/Button';
import { Card, CardContent } from './components/Card';
import { Input } from './components/Input';
import { Select } from './components/Select';
import { Textarea } from './components/Textarea';

type Route = 'landing' | 'role' | 'signup-student' | 'signup-business' | 'student-home' | 'business-dashboard' | 'vacancy-detail';
export default function App() {
  const [route, setRoute] = useState<Route>('landing');
  const [role, setRole] = useState<'student' | 'business' | null>(null);

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Header onNav={(r)=>setRoute(r)} />
      {route === 'landing' && <Landing onCTA={()=>setRoute('role')} />}
      {route === 'role' && <RolePicker onPick={(r)=>{ setRole(r); setRoute(r==='student' ? 'signup-student' : 'signup-business'); }} />}
      {route === 'signup-student' && <SignupStudent onDone={()=>setRoute('student-home')} />}
      {route === 'signup-business' && <SignupBusiness onDone={()=>setRoute('business-dashboard')} />}
      {route === 'student-home' && <StudentHome onOpenVacancy={()=>setRoute('vacancy-detail')} />}
      {route === 'vacancy-detail' && <VacancyDetail onApply={()=>setRoute('student-home')} />}
      {route === 'business-dashboard' && <BusinessDashboard />}
      <Footer />
    </div>
  );
}

function Header({ onNav }:{ onNav:(r:any)=>void }){
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-neutral-200">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-2xl bg-ggreen-700 text-white grid place-items-center font-bold">G</div>
          <span className="font-semibold">Gappie</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a className="hover:opacity-70" onClick={()=>onNav('landing')}>Home</a>
          <a className="hover:opacity-70" onClick={()=>onNav('student-home')}>Voor scholieren</a>
          <a className="hover:opacity-70" onClick={()=>onNav('business-dashboard')}>Voor ondernemers</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={()=>onNav('role')}>Inloggen</Button>
          <Button onClick={()=>onNav('role')}>Aanmelden</Button>
        </div>
      </div>
    </header>
  )
}

function Landing({ onCTA }:{ onCTA:()=>void }){
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-16 grid gap-12">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Vind je bijbaan om de hoek 🌟</h1>
          <p className="mt-4 text-lg text-neutral-600">Eerlijk, lokaal en overzichtelijk — en in een paar klikken aan de slag. Bekijk alvast bedrijven in <span className="text-ggreen-700 font-semibold">Apeldoorn</span>.</p>
        </div>
        <div className="rounded-2xl border border-neutral-200 overflow-hidden">
          <div className="relative h-[420px] bg-[url('https://tile.openstreetmap.org/6/33/21.png')] bg-cover bg-center after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-t after:from-ggreen-800/60 after:to-transparent" title="Kaartvoorbeeld Apeldoorn">
            {/* Static preview background; replace with real map later */}
          </div>
        </div>
        <div className="text-center">
          <Button size="xl" className="min-w-[300px] shadow-lg" onClick={onCTA}>🚀 Meld je nu aan</Button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {t:'Voor scholieren', d:'Filter op afstand, netto loon en uren. Solliciteer direct vanuit de app.'},
            {t:'Voor ondernemers', d:'Plaats onbeperkt vacatures en chat met kandidaten.'},
            {t:'Eerlijk & lokaal', d:'14 dagen gratis · daarna €29 p/m · maandelijks opzegbaar.'},
          ].map((x,i)=>(
            <Card key={i}><CardContent><div className="font-semibold">{x.t}</div><p className="text-neutral-600 mt-2">{x.d}</p></CardContent></Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function RolePicker({ onPick }:{ onPick:(r:'student'|'business')=>void }){
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <h2 className="text-3xl font-bold text-center">Kies je rol</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <Card><CardContent>
          <h3 className="text-xl font-semibold">Ik ben scholier/student</h3>
          <p className="text-neutral-600 mt-2">Maak een profiel aan en ontdek bijbanen bij jou in de buurt.</p>
          <Button className="mt-4" onClick={()=>onPick('student')}>Doorgaan</Button>
        </CardContent></Card>
        <Card><CardContent>
          <h3 className="text-xl font-semibold">Ik ben ondernemer</h3>
          <p className="text-neutral-600 mt-2">Plaats vacatures en bereik gemotiveerde jongeren.</p>
          <Button className="mt-4" onClick={()=>onPick('business')}>Doorgaan</Button>
        </CardContent></Card>
      </div>
    </section>
  )
}

function Row({children}:{children:React.ReactNode}){
  return <div className="grid md:grid-cols-2 gap-4">{children}</div>;
}

function SignupStudent({ onDone }:{ onDone:()=>void }){
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="text-3xl font-bold">Account aanmaken – Scholier</h2>
      <p className="text-neutral-600 mt-1">Vul je gegevens in. Later kun je alles aanpassen.</p>
      <div className="mt-6 grid gap-4">
        <Row>
          <Input label="Voornaam" placeholder="Alex" />
          <Input label="Achternaam" placeholder="Jansen" />
        </Row>
        <Row>
          <Input type="email" label="E‑mail" placeholder="alex@example.com" />
          <Input type="password" label="Wachtwoord" placeholder="••••••••" />
        </Row>
        <Row>
          <Input type="number" label="Leeftijd" placeholder="17" />
          <Input label="Woonplaats" placeholder="Apeldoorn" />
        </Row>
        <Row>
          <Select label="Max. reisafstand (km)">
            <option>2</option><option>5</option><option>10</option><option>15</option>
          </Select>
          <Select label="Beschikbaarheid">
            <option>Doordeweeks avonden</option><option>Weekenden</option><option>Flexibel</option>
          </Select>
        </Row>
        <Row>
          <Select label="Sectorvoorkeur">
            <option>Horeca</option><option>Retail</option><option>Fiets/Techniek</option><option>Magazijn/Logistiek</option>
          </Select>
          <Select label="Netto uurloon (verwachting)">
            <option>€7–€8</option><option>€8–€9</option><option>€9–€10</option><option>€10–€12</option>
          </Select>
        </Row>
        <Textarea label="Korte intro (optioneel)" placeholder="Vertel kort iets over jezelf…" />
        <div className="grid md:grid-cols-3 gap-4">
          <Input type="file" label="CV upload (pdf)" />
          <Input label="Radius (km)" placeholder="5" />
          <Select label="Vervoer">
            <option>Lopen</option><option>Fiets</option><option>OV</option>
          </Select>
        </div>
        <div className="mt-4 flex gap-3">
          <Button onClick={onDone}>Account aanmaken</Button>
          <Button variant="outline">Annuleren</Button>
        </div>
      </div>
    </section>
  )
}

function SignupBusiness({ onDone }:{ onDone:()=>void }){
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <h2 className="text-3xl font-bold">Account aanmaken – Ondernemer</h2>
      <p className="text-neutral-600 mt-1">Vul je bedrijfsgegevens in. Je start 14 dagen gratis.</p>
      <div className="mt-6 grid gap-4">
        <Row>
          <Input label="Bedrijfsnaam" placeholder="Bakkerij de Boer" />
          <Input label="KvK-nummer" placeholder="12345678" />
        </Row>
        <Row>
          <Input label="Vestigingsadres" placeholder="Hoofdstraat 12, Apeldoorn" />
          <Select label="Branche">
            <option>Horeca</option><option>Retail</option><option>Dienstverlening</option><option>Logistiek</option>
          </Select>
        </Row>
        <Row>
          <Input label="Contactpersoon" placeholder="K. de Boer" />
          <Input type="tel" label="Telefoon" placeholder="06 1234 5678" />
        </Row>
        <Row>
          <Input type="email" label="E‑mail" placeholder="contact@bakkerijdeboer.nl" />
          <Input type="password" label="Wachtwoord" placeholder="••••••••" />
        </Row>
        <Row>
          <Input type="file" label="Logo upload (png/jpg)" />
          <Select label="Aantal vestigingen">
            <option>1</option><option>2–5</option><option>6–10</option><option>10+</option>
          </Select>
        </Row>
        <Textarea label="Bedrijfsomschrijving" placeholder="Korte beschrijving van het bedrijf…" />
        <div className="mt-4 flex gap-3">
          <Button onClick={onDone}>Account aanmaken & start proef</Button>
          <Button variant="outline">Annuleren</Button>
        </div>
      </div>
    </section>
  )
}

function StudentHome({ onOpenVacancy }:{ onOpenVacancy:()=>void }){
  const vacancies = [
    {title:"Barista – Koffiebar De Hoek", distance:"0,8 km", pay:"€9,50 netto/u", hours:"8–12 u/w"},
    {title:"Fietsenmaker Assistent – BikeSpot", distance:"1,2 km", pay:"€10,00 netto/u", hours:"6–10 u/w"},
    {title:"Keukenhulp – Trattoria Luca", distance:"2,1 km", pay:"€9,25 netto/u", hours:"10–16 u/w"},
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 grid md:grid-cols-[360px,1fr] gap-6">
      <aside className="rounded-2xl border p-4">
        <div className="font-semibold">Filters</div>
        <div className="mt-3 grid gap-3">
          <Select label="Afstand (km)"><option>2</option><option>5</option><option>10</option><option>15</option></Select>
          <Select label="Sector"><option>Alle</option><option>Horeca</option><option>Retail</option><option>Techniek</option></Select>
          <Select label="Netto uurloon"><option>Alle</option><option>€8+</option><option>€9+</option><option>€10+</option></Select>
          <Select label="Uren/week"><option>Alle</option><option>4–8</option><option>8–12</option><option>12–16</option></Select>
        </div>
        <div className="mt-4">
          <Button className="w-full">Zoeken</Button>
        </div>
        <div className="mt-6 text-sm text-neutral-600">Apeldoorn en omgeving</div>
      </aside>
      <div className="grid gap-4">
        <div className="rounded-2xl border overflow-hidden">
          <div className="relative h-[420px] bg-[url('https://tile.openstreetmap.org/6/33/21.png')] bg-cover bg-center after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-t after:from-ggreen-800/60 after:to-transparent" title="Interatieve kaart placeholder"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {vacancies.map((v,i)=>(
            <Card key={i}><CardContent>
              <div className="font-medium">{v.title}</div>
              <div className="text-sm text-neutral-600 mt-1">📍 {v.distance} • 💶 {v.pay} • ⏱ {v.hours}</div>
              <Button size="sm" className="mt-3" onClick={onOpenVacancy}>Bekijk</Button>
            </CardContent></Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function VacancyDetail({ onApply }:{ onApply:()=>void }){
  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <div className="grid md:grid-cols-[1fr,320px] gap-6">
        <div>
          <h2 className="text-2xl font-bold">Barista – Koffiebar De Hoek</h2>
          <p className="text-neutral-600 mt-2">Apeldoorn • €9,50 netto/u • 8–12 u/w</p>
          <h3 className="mt-6 font-semibold">Beschrijving</h3>
          <p className="text-neutral-700 mt-1">We zoeken een enthousiaste barista met weekendbeschikbaarheid. Ervaring is fijn maar niet vereist.</p>
          <h3 className="mt-6 font-semibold">Voorwaarden</h3>
          <ul className="list-disc pl-5 text-neutral-700">
            <li>Reiskosten vergoeding mogelijk</li>
            <li>Flexibele roosters</li>
            <li>Doorgroeimogelijkheden</li>
          </ul>
        </div>
        <Card><CardContent>
          <div className="font-semibold">Solliciteren</div>
          <Input className="mt-3" label="Bericht" placeholder="Korte motivatie…" />
          <Input className="mt-3" type="file" label="CV upload (pdf)" />
          <Button className="mt-4 w-full" onClick={onApply}>Verstuur naar ondernemer</Button>
        </CardContent></Card>
      </div>
    </section>
  )
}

function BusinessDashboard(){
  const inbox = [
    {from:"Alex (17)", title:"Sollicitatie: Barista", time:"2m geleden"},
    {from:"Sam (18)", title:"Vraag over uren", time:"1u geleden"},
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 grid md:grid-cols-[1fr,360px] gap-6">
      <div>
        <h2 className="text-3xl font-bold">Dashboard</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            {label:"Actieve vacatures", value:"3"},
            {label:"Nieuwe reacties", value:"5"},
            {label:"Scholieren actief in jouw stad", value:"124"},
          ].map((c,i)=>(
            <div key={i} className="rounded-2xl border p-4">
              <div className="text-sm text-neutral-500">{c.label}</div>
              <div className="text-3xl font-extrabold mt-1 text-ggreen-700 bg-accent-100 px-3 py-1 rounded-xl">{c.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border">
          <div className="p-4 border-b font-semibold">Inbox</div>
          <div className="p-4 grid gap-3">
            {inbox.map((m,i)=>(
              <div key={i} className="rounded-xl border p-3 hover:bg-neutral-50">
                <div className="font-medium">{m.title}</div>
                <div className="text-sm text-neutral-600">{m.from} • {m.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <aside className="rounded-2xl border p-4">
        <div className="font-semibold">Nieuwe vacature plaatsen</div>
        <Input className="mt-3" label="Functie" placeholder="Weekendhulp Bediening" />
        <Input className="mt-3" label="Netto uurloon" placeholder="€10,00" />
        <Input className="mt-3" label="Uren per week" placeholder="8–12" />
        <Input className="mt-3" label="Locatie" placeholder="Binnenstad Apeldoorn" />
        <Textarea className="mt-3" label="Beschrijving" placeholder="Korte omschrijving…" />
        <Button className="mt-4 w-full">Publiceer</Button>

        <div className="mt-8 rounded-xl bg-emerald-50 p-3 text-sm">
          <div className="font-semibold text-ggreen-700">14 dagen gratis</div>
          <div>Daarna €29 p/m, maandelijks opzegbaar.</div>
        </div>
      </aside>
    </section>
  )
}

function Footer(){
  return (
    <footer className="mt-16 border-t">
      <div className="mx-auto max-w-6xl px-4 py-10 grid md:grid-cols-3 gap-6 text-sm text-neutral-600">
        <div>
          <div className="font-semibold text-neutral-900">Gappie</div>
          <p className="mt-2">Voor scholieren en ondernemers. Lokaal, eerlijk en overzichtelijk.</p>
        </div>
        <div>
          <div className="font-semibold text-neutral-900">Links</div>
          <ul className="mt-2 space-y-1">
            <li><a>Voor scholieren</a></li>
            <li><a>Voor ondernemers</a></li>
            <li><a>Prijzen</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-neutral-900">Legal</div>
          <ul className="mt-2 space-y-1">
            <li>Privacy</li>
            <li>Cookies</li>
            <li>Voorwaarden</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
