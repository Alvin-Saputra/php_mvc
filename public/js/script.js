$(function(){
    $('.tombolTambahData').on('click', function(){
        $('#judulModal').html('Tambah Data Mahasiswa');
        $('.modal-footer button[type=submit]').html('Tambah Data')
    });

    $('.tampilModalUbah').on('click', function(){
        console.log("ok");
        
        $('#judulModal').html('Ubah Data Mahasiswa');
        $('.modal-footer button[type=submit]').html('Ubah Data')
        const id = $(this).data('id');
        // console.log(id);

        $('.modal-body form').attr('action', 'http://localhost/phpmvc/public/mahasiswa/ubah');

        $.ajax({
            url: 'http://localhost/phpmvc/public/mahasiswa/getubah',
            data: {id: id},
            method: 'post', 
            dataType: 'json', 
            success: function(data){
                console.log(data);
                $('#nama').val(data.nama);
                $('#nrp').val(data.nrp);
                $('#email').val(data.email);
                $('#jurusan').val(data.jurusan);
                $('#id').val(data.id);
            }
        });

    });

  
});