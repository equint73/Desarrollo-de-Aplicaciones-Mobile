import { Directive, forwardRef, Input } from "@angular/core";
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from "@angular/forms";

@Directive({
  selector: "[appTextoMinimo]",
  providers: [{
    provide: NG_VALIDATORS,
    useExisting: forwardRef(() => TextoMinimoDirective),
    multi: true
  }]
})
export class TextoMinimoDirective implements Validator {
  @Input() appTextoMinimo = 3;

  validate(control: AbstractControl): ValidationErrors | null {
    const value = control.value == null ? "" : String(control.value).trim();
    if (!value) return null;
    return value.length >= Number(this.appTextoMinimo)
      ? null
      : { textoMinimo: { requerido: Number(this.appTextoMinimo), actual: value.length } };
  }
}
