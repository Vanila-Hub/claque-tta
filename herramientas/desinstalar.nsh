; Al desinstalar a mano, pregunta si se borran tambien los datos. En una actualizacion o con /S no pregunta y no borra nada.
; Lo que haya en Videos\Clipper (videos y proyectos) no se toca nunca.
!macro customUnInit
  Push $R0
  Push $R1
  ${GetParameters} $R0
  ClearErrors
  ${GetOptions} $R0 "/S" $R1
  ${If} ${Errors}
    ${IfNot} ${isUpdated}
      MessageBox MB_YESNO|MB_ICONQUESTION|MB_DEFBUTTON2 "¿Quieres borrar también tus datos de Clipper?$\r$\n$\r$\nSe borran las conversaciones, los vídeos programados, los ajustes, las cuentas y claves conectadas y las voces descargadas. No se puede deshacer.$\r$\n$\r$\nTus vídeos y proyectos de la carpeta Vídeos\Clipper no se borran.$\r$\n$\r$\nSí: la próxima vez empiezas de cero.$\r$\nNo: si lo vuelves a instalar, sigue todo como estaba." IDNO clipper_guarda
      RMDir /r "$APPDATA\Clipper"
      RMDir /r "$LOCALAPPDATA\clipper-updater"
      ; la marca de "de cero": al reinstalar, la lista no ensena los proyectos de antes (siguen en Videos\Clipper y se pueden abrir)
      CreateDirectory "$APPDATA\Clipper"
      FileOpen $R1 "$APPDATA\Clipper\de-cero" w
      FileClose $R1
      clipper_guarda:
    ${EndIf}
  ${EndIf}
  ClearErrors
  Pop $R1
  Pop $R0
!macroend
