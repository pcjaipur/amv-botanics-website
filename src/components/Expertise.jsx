
import { motion } from "motion/react";

import vinodImage from "../assets/team/vinod.jpg";
import nitashaImage from "../assets/team/nitasha.jpg";
import khushiImage from "../assets/team/khushi.jpg";
import deveshwariImage from "../assets/team/deveshwari.jpg";
import ramniwasImage from "../assets/team/ramniwas.jpg";
import yudhisterImage from "../assets/team/yudhister.jpg";

const teamMembers = [
  {
    name: "Vinod Kumar Deshwal",
    designation: "Founder & CEO",
    experience: "40 Years of Manufacturing & R&D Experience",
    image: vinodImage,
    featured: true,
  },
  {
    name: "Nitasha",
    designation: "Plant Manager",
    experience: "15 Years of Experience",
    image: nitashaImage,
    theme: "bg-[#FFF0E5] border-[#F3C5A8]",
    badge: "bg-orange-100 text-orange-800",
  },
  {
    name: "Khushi Kumawat",
    designation: "Quality Control (QC)",
    experience: "3 Years of Experience",
    image: khushiImage,
    theme: "bg-[#F0ECFF] border-[#D3C7FA]",
    badge: "bg-purple-100 text-purple-800",
  },
  {
    name: "Deveshwari",
    designation: "Production",
    experience: "10 Years of Experience",
    image: deveshwariImage,
    theme: "bg-[#FFF0F1] border-[#F4C5CC]",
    badge: "bg-rose-100 text-rose-800",
  },
  {
    name: "Dr. RamNiwas Sharma",
    designation: "Chemist",
    experience: "25 Years of Experience",
    image: ramniwasImage,
    theme: "bg-[#EAF4FF] border-[#BED9F5]",
    badge: "bg-blue-100 text-blue-800",
  },
  {
    name: "Yudhister",
    designation: "Quality Control (QC)",
    experience: "22 Years of Experience",
    image: yudhisterImage,
    theme: "bg-[#E9F6EF] border-[#B9DFC7]",
    badge: "bg-emerald-100 text-emerald-800",
  },
];

function Expertise() {
  return (
    <section
      id="expertise"
      className="relative overflow-hidden bg-[#F8F5EC] px-6 py-20 md:px-16 md:py-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#D4B77B]/15 blur-3xl" />

      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-[#173D2B]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#A66A36] md:text-sm">
            The People Behind Our Excellence
          </p>

          <h2 className="font-serif text-4xl font-semibold leading-tight text-[#173D2B] md:text-6xl">
            Our <span className="italic text-[#A66A36]">Expertise</span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#D4B77B]" />

          <p className="mt-6 text-base leading-8 text-gray-600 md:text-lg">
            Meet the experienced professionals behind AMV Botanics,
            bringing together leadership, manufacturing knowledge,
            quality control and technical expertise.
          </p>
        </motion.div>

        {/* Team Members Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              className={`group relative flex flex-col items-center overflow-hidden rounded-3xl border p-8 text-center transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${
                member.featured
                  ? "border-[#D4B77B] bg-[#173D2B] shadow-lg"
                  : `${member.theme} shadow-md`
              }`}
            >

              {/* Decorative Circle */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#D4B77B]/10 transition-transform duration-500 group-hover:scale-150" />

              {/* Profile Picture */}
              <div
                className={`relative mb-6 h-48 w-48 overflow-hidden rounded-full border-[6px] p-1 transition-transform duration-500 group-hover:scale-105 ${
                  member.featured
                    ? "border-[#D4B77B] shadow-xl"
                    : "border-white shadow-lg"
                }`}
              >
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.designation} at AMV Botanics`}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              {/* Name */}
              <h3
                className={`relative font-serif text-xl font-bold md:text-2xl ${
                  member.featured
                    ? "text-[#F8E8C7]"
                    : "text-[#173D2B]"
                }`}
              >
                {member.name}
              </h3>

              {/* Designation */}
              <p
                className={`relative mt-3 rounded-full px-5 py-2 text-sm font-semibold tracking-wide ${
                  member.featured
                    ? "bg-[#D4B77B]/20 text-[#F8E8C7]"
                    : member.badge
                }`}
              >
                {member.designation}
              </p>

              {/* Experience */}
              {member.experience && (
                <p
                  className={`relative mt-5 max-w-xs text-sm leading-7 ${
                    member.featured
                      ? "text-[#F8E8C7]/90"
                      : "text-gray-700"
                  }`}
                >
                  {member.experience}
                </p>
              )}

              {/* Bottom Decoration */}
              <div className="relative mt-7 h-1 w-12 rounded-full bg-[#D4B77B] transition-all duration-500 group-hover:w-24" />

            </motion.div>
          ))}

        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 text-center"
        >
          <p className="font-serif text-xl italic text-[#713817] md:text-2xl">
            Experience. Expertise. Excellence.
          </p>

          <p className="mt-3 text-sm text-gray-600">
            Together, building a healthier future through Ayurveda.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default Expertise;
