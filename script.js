$(document).ready(function() {
    
    $("#form-tarefa").submit(function(event) {
        event.preventDefault(); 

       
       
       
        const tarefa = $("#nome-tarefa").val().trim();
        
        if (tarefa !== "") {
          
            $("#lista-tarefas").append(`<li>${tarefa}</li>`);
           
            $("#nome-tarefa").val(""); 

        }
    });

   
    $("#lista-tarefas").on("click", "li", function() {
       
        $(this).toggleClass("feita");
   
    });

 
    $("#lista-tarefas").on("contextmenu", "li", function(event) {
        
        event.preventDefault(); 
      
        $(this).toggleClass("feita");
    });

});