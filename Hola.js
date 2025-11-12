function maskPII(data) {
    return {
      name: data.name ? data.name[0] + "***" : null,
      email: data.email ? data.email.replace(/(.{2}).+(@.+)/, "$1***$2") : null,
      phone: data.phone ? data.phone.replace(/\d{4}$/, "****") : null,
      address: data.address ? "MASKED" : null
    };
  }
  
  // Simulación de entrada
  const userData = {
    name: "Carlos",
    email: "carlos@example.com",
    phone: "5551234567",
    address: "Av. Pirul 123, Teotihuacán"
  };
  
  // Log enmascarado
  console.log("Masked Log:", maskPII(userData));
  