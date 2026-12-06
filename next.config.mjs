// Copia de prueba en la nube (Toque en Railway): la vista previa se abre desde otro dominio,
// así que next dev debe aceptar ese origen para HMR. En producción la variable no existe.
const devOrigins = process.env.TOQUE_ALLOWED_DEV_ORIGINS?.split(',').filter(Boolean);

export default devOrigins?.length ? { allowedDevOrigins: devOrigins } : {};
