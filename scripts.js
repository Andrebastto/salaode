const bookingForm = document.getElementById('booking-form');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    const formattedDate = new Date(date).toLocaleDateString('pt-BR');
    const whatsappMessage = `Olá! Gostaria de agendar um horário no Glamour Beauty.\n\n*Nome:* ${name}\n*Telefone:* ${phone}\n*Serviço:* ${service}\n*Data:* ${formattedDate}\n*Horário:* ${time}`;

    const phoneNumber = "5561998247363"; // Substitua pelo número do WhatsApp do salão
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, '_blank');
});