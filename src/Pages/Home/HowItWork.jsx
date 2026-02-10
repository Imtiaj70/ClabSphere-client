import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  UserPlus,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import Container from "../../Pages/Shared/Container";

const steps = [
  {
    icon: Users,
    title: "Discover Local Clubs",
    description:
      "Browse photography, hiking, tech, book, and other community clubs near you and find groups that match your interests.",
    color: "bg-indigo-500",
  },
  {
    icon: UserPlus,
    title: "Join Clubs Easily",
    description:
      "Join free or paid clubs instantly. Complete your profile and become part of communities you resonate with.",
    color: "bg-violet-500",
  },
  {
    icon: CalendarDays,
    title: "Attend Events",
    description:
      "Register for meetups, workshops, and events organized by clubs and stay actively engaged.",
    color: "bg-pink-500",
  },
  {
    icon: ShieldCheck,
    title: "Admin Managed Platform",
    description:
      "Admins ensure secure management of clubs, members, payments, and events for a smooth experience.",
    color: "bg-amber-500",
  },
];

const HowItWork = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-violet-100 text-violet-700 rounded-full text-sm font-medium mb-4">
            Simple Process
          </span>

          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            How ClubSphere Works
          </h2>

          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            ClubSphere makes discovering, joining, and managing clubs simple and enjoyable.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-gray-300 to-transparent" />
              )}

              <div className="text-center">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-20 h-20 ${step.color} rounded-2xl mx-auto flex items-center justify-center shadow-lg`}
                >
                  <step.icon className="w-10 h-10 text-white" />
                </motion.div>

                <div className="mt-6">
                  <span className="text-sm font-bold text-gray-400">
                    Step {index + 1}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-1">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mt-2">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HowItWork;
