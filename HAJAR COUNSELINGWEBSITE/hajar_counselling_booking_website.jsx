import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

export default function HajarCounsellingWebsite() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    session: "",
    phone: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedDate = new Date(form.date);
    const day = selectedDate.getDay();

    // Block weekend (0 = Sunday, 6 = Saturday)
    if (day === 0 || day === 6) {
      alert("Maaf, sesi hanya tersedia Isnin hingga Jumaat.");
      return;
    }

    if (!form.time) {
      alert("Sila pilih slot masa.");
      return;
    }

    const phoneNumber = "601123161773";

    const text = `Assalamualaikum Puan Hajar,%0A%0ASaya ingin membuat temujanji kaunseling dengan butiran berikut:%0A%0ANama: ${form.name}%0AEmail: ${form.email}%0AJenis Sesi: ${form.session}%0ANo. Telefon: ${form.phone}%0ATarikh Pilihan: ${form.date}%0ASlot Masa: ${form.time}%0A%0ARingkasan Isu: ${form.message || "-"}%0A%0ASaya maklum bahawa tempahan sah selepas bayaran deposit RM15 dibuat.`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${text}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#f5f3ef] flex flex-col items-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl"
      >
        <Card className="rounded-2xl shadow-lg bg-white">
          <CardContent className="p-8">
            <h1 className="text-3xl font-semibold text-gray-800 mb-2">
              Anda Tidak Perlu Hadapi Ini Sendirian
            </h1>
            <p className="text-gray-600 mb-6">
              Kaunseling Profesional & Sulit 
              <br />
              <span className="font-medium">
                Hajar Masturina binti Abdullah
              </span>
              <br />
              Kaunselor Berdaftar (KB12851) | Perakuan Amalan (PA12463)
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-medium mb-4">Tempah Temujanji</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    name="name"
                    placeholder="Nama Penuh"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    />
                  <Input
                    name="session"
                    placeholder="Bersemuka/Online"
                    value={form.session}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    name="phone"
                    placeholder="No. Telefon"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                  />

                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-2xl p-2 text-sm"
                  >
                    <option value="">Pilih Slot Masa</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="12:00 PM">12:00 PM</option>
                    <option value="2:00 PM">3:00 PM</option>
                    <option value="8:00 PM (Online Sahaja)">8:00 PM (Online Sahaja)</option>
                  </select>
                  <Textarea
                    name="message"
                    placeholder="Ringkasan isu (optional)"
                    value={form.message}
                    onChange={handleChange}
                  />
                  <p className="text-xs text-gray-500">
                    *Tempahan hanya disahkan selepas bayaran deposit RM15 dibuat.
                  </p>
                  <Button className="w-full rounded-2xl">
                    Hantar Permintaan
                  </Button>
                </form>
              </div>

              <div className="bg-[#eef2ea] p-6 rounded-2xl">
                <h2 className="text-xl font-medium mb-4">Jenis Sesi</h2>
                <ul className="space-y-3 text-gray-700">
                  <li>✔️ Individu</li>
                  <li>✔️ Perkahwinan</li>
                  <li>✔️ Keluarga</li>
                  <li>✔️ Mental Health</li>
                </ul>
                <p className="mt-6 text-sm text-gray-600">
                  Lokasi: Kuala Lumpur / Online
                </p>
                <p className="text-sm text-gray-600">
                  WhatsApp: +60 11-2316 1773
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="text-xs text-gray-500 mt-6 text-center">
          © {new Date().getFullYear()} Hajar Masturina binti Abdullah. All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}
