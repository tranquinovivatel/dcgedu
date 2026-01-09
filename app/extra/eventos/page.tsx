import { Calendar, MapPin, ArrowRight, Clock } from "lucide-react"
import Image from "next/image"
import { EVENTS } from "@/lib/constants"

export default function EventosPage() {
  const upcomingEvents = EVENTS.filter((e) => e.status === "upcoming")
  const pastEvents = EVENTS.filter((e) => e.status === "past")

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-7smile-blue-dark py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Agenda de Eventos</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Acompanhe as nossas conferências, workshops e formações técnicas.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
          Próximas Actividades
          <span className="h-2 w-2 rounded-full bg-7smile-orange animate-pulse" />
        </h2>

        <div className="grid gap-8 lg:grid-cols-2">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col md:flex-row group hover:shadow-xl transition-all"
            >
              <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-full md:w-2/5 overflow-hidden">
  <Image
    src={event.image}
    alt={event.title}
    fill
    sizes="(max-width: 768px) 100vw, 40vw"
    className="object-cover transition-transform duration-500 group-hover:scale-110"
  />

  <div className="absolute top-4 left-4 bg-7smile-orange text-white px-4 py-1 rounded-full text-xs font-bold uppercase">
    {event.type}
  </div>


              </div>
              <div className="p-8 md:w-3/5 flex flex-col">
                <div className="flex items-center gap-4 text-sm text-7smile-orange font-bold mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(event.date).toLocaleDateString("pt-PT", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    09:00
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-7smile-blue-dark">{event.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow">{event.description}</p>
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
                  <MapPin className="h-4 w-4 text-7smile-orange" />
                  {event.location}
                </div>
                <button className="w-full md:w-max px-6 py-3 bg-slate-100 text-7smile-blue-dark rounded-xl font-bold hover:bg-7smile-orange hover:text-white transition-all flex items-center justify-center gap-2">
                  Saber mais
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24">
          <h2 className="text-3xl font-bold mb-10">Eventos Realizados</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {pastEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 grayscale hover:grayscale-0 transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <span className="text-white font-bold border-2 border-white px-4 py-2 rounded-lg">Ver Resumo</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                  <p className="text-sm text-slate-500">{new Date(event.date).getFullYear()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
