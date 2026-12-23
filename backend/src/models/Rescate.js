const mongoose = require('mongoose');

const rescateSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true, // Quita espacios sobrantes al inicio y final
    },
    descripcion: {
      type: String,
      required: [true, 'La descripción es obligatoria'],
      trim: true,
    },
    categoria: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      enum: ['Perro', 'Gato', 'Silvestre'], // Solo acepta estos 3 valores
    },
    urgencia: {
      type: String,
      required: [true, 'La urgencia es obligatoria'],
      enum: ['Alta', 'Media', 'Baja'],
    },
    estado: {
      type: String,
      enum: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'],
      default: 'Rescatado', // Si no se envía al crear, inicia como "Rescatado"
    },
  },
  {
    timestamps: true, // Agrega automáticamente createdAt y updatedAt
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        ret.id = ret._id; // Muestra "id" en el JSON además de "_id"
        delete ret.__v;   // Limpia el campo interno __v de Mongoose
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Rescate', rescateSchema);