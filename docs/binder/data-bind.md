


"data-bind=x" : this attibutes indicate that the html elemnt using it  will craay the text represenntation of the object x in the compoennt.ts classe
x can be :
    simple variable (like: "pageTitle" , "username", ...)
    object attribute (like: "user.name" , "user.session.token" , ... ) 





for handling this binding i implemented a method called  :
    dot-path (property path) resolution over a runtime context, with fail-safe semantics.

resolution algorithme :
    inputs :
        context : the stackContext that hold the compoennt insatnce and other stacked context,
        binding key : string (eg: "user.session.token")

    process:
        1- split the binding key by "."
        2- get the first elment in the array 
        3- resolve it from the stackContext
        4- if exist continue else abort and return nudefined and log a warning
        5- currentValue = foundedVar
        6- iterate the rest of the array 
        7- at each step :
            if segment exist in currentValue then currentValue = currentValue[segment]
            else abort and retun ndefined
        8- return the final var
        

    ex :
        stackContext
        key = "user.session.token"


        1 -> ["user", "session", "token"]
        2 -> firstElment = "user"
        3 -> userValue = stackContext.resolve(firstElment)
        4 -> if userValue is undefined -> retunr undefined
        5 -> currentValue = userValue

        6 -> start looping over the next of the array
            segment = "session"
            if "session" in currentValue 
                currentValue = currentValue["session"]
            else retrun underfined

            segment = "token"
            if "token" in currentValue 
                currentValue = currentValue["token"]
            else retrun underfined

        finally return currentValue 




caracteristiques :
    Deterministic: same inputs → same output

    Fail-safe: no runtime exceptions during traversal

    Context-aware: first segment resolved through stackContext

    Scope-ready: naturally supports layered contexts (data-for, component instance, locals)

    Side-effect free: pure read operation