document.addEventListener("DOMContentLoaded", function () {
    const validation = new JustValidate("#custom-input");
  
    validation.addField("#user-name", [
      {
        rule: "required",
        errorMessage: "Данное поле должно быть заполнено",
      },
      {
        rule: "minLength",
        value: 5,
        errorMessage: "ФИО должно содержать минимум 5 символов",
      },
      {
        rule: "maxLength",
        value: 50,
        errorMessage: "ФИО не должно превышать 50 символов",
      },
      {
        rule: "customRegexp",
        value: /^[А-ЯЁа-яё\s-]+$/,
        errorMessage: "Допустимы только буквы и пробел",
      },
    ]);
    validation.addField("#user-number", [
        {
          rule: "required",
          errorMessage: "Данное поле должно быть заполнено",
        },
        {
          rule: "minLength",
          value: 12,
          errorMessage: "ФИО должно содержать минимум 5 символов",
        },
        {
          rule: "number",
          value: /^[А-ЯЁа-яё\s-]+$/,
          errorMessage: "Допустимы только цифры",
        },
      ]);
  });
  
