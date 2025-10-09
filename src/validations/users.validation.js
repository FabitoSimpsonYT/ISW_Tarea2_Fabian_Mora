"use strict";
import Joi from "joi";

export const createValidation = Joi.object({
    email: Joi.string()
        .min(15)
        .max(25)
        .pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)
        .required()
        .messages({
            "string.pattern.base": "El email debe tener el formato usuario@ejemplo.com, ademas que solo debe contener letras, numeros y puntos.",
            "string.min": "El email debe tener al menos 15 caracteres, contando con el dominio.",
            "string.max": "El email no puede exceder los 25 caracteres, contando con el dominio.",
            "string.empty": "El email es obligatorio."
        }),
    password: Joi.string()
        .min(8)
        .max(20)
        .required()
        .messages({
        "string.empty": "La contraseña no puede estar vacia.",
        "any.required": "La contraseña es obligatoria.",
        "string.min": "La contraseña debe tener 8 caracteres como minimo.",
        "string.max": "La contraseña debe tener como maximo 20 caracteres."
    })
})


export const loginValidation = Joi.object({
    email: Joi.string()
    .email()
    .required()
    .messages({
        "string.email": "El correo electronico debe ser valido.",
        "string.empty": "El correo electronico es obligatorio",
    }),
    password: Joi.string().required().messages({
        "string.empty": "La contraseña no puede estar vacia",
        "any.required": "La contraseña es obligatoria",
    }),
})



